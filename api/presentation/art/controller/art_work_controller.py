import uuid

from drf_spectacular.utils import extend_schema
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound
from rest_framework.parsers import MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.request import Request
from rest_framework.response import Response

from apps.art.models import Artist, ArtWork
from common.aws.s3_bucket import JOBONGER_IMAGE_DEMO
from common.aws.s3_manager import S3Manager
from presentation.art.spec.request_spec.art_work_carousel_spec import ArtWorkCarouselRequestSpec
from presentation.art.spec.request_spec.art_work_upload_spec import ArtWorkUploadRequestSpec
from presentation.art.spec.response_spec.artwork_list_spec import ArtWorkListResponseSpec


from PIL import Image
import requests
from io import BytesIO

class ArtWorkController(viewsets.ViewSet):
    queryset = None

    permission_classes = (AllowAny,)

    @extend_schema(
        tags=["ArtWork"],
    )
    def retrieve(self, request: Request, pk: int):
        """nothing"""
        return Response({})

    def _get_base_query(self):
        return ArtWork.objects.select_related("artist").all().order_by("-id")

    @extend_schema(
        tags=["ArtWork"],
        responses={200: ArtWorkListResponseSpec},
    )
    def list(self, request: Request):
        art_work_list = list(self._get_base_query())
        _data = {"art_work_list": art_work_list}

        temp_data = []
        for d in _data["art_work_list"]:
            response = requests.get(d["image_url"])
            image = Image.open(BytesIO(response.content))
            d["width"] = image.size[0]
            d['height'] = image.size[1]
            temp_data.append(d)

        return Response(ArtWorkListResponseSpec(temp_data).data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=["ArtWork"],
        request=ArtWorkCarouselRequestSpec,
        responses={200: ArtWorkListResponseSpec},
    )
    @action(detail=False, methods=['POST'], url_path=r"carousel")
    def carousel(self, request: Request):
        art_work_id_list = request.data.get("art_work_id_list", None)
        _base_query = self._get_base_query()
        if art_work_id_list:
            art_work_list = list(_base_query.filter(id__in=art_work_id_list))
        else:
            art_work_list = list(_base_query)
        _data = {"art_work_list": art_work_list}

        return Response(ArtWorkListResponseSpec(_data).data, status=status.HTTP_200_OK)

    @extend_schema(
        tags=["ArtWork"],
        request=ArtWorkUploadRequestSpec,
    )
    @action(detail=False, methods=['POST'], url_path=r"upload", parser_classes=(MultiPartParser,))
    def upload(self, request: Request):
        artist_name = request.data.get("artist_name", None)
        title = request.data.get("title", None)
        description = request.data.get("description", None)
        image_file = request.data.get("image_file", None)

        material = request.data.get("material", None)
        size = request.data.get("size", None)
        year = int(request.data.get("year", 0))

        # 1. 아티스트 이름과 일치하도록 넣기.
        artist = Artist.objects.filter(name=artist_name).first()
        if not artist:
            raise NotFound("Artist not found")

        # S3 에 데이터 업로드
        extension = image_file.name.split(".")[-1]
        s3_manager = S3Manager()
        image_url = s3_manager.upload_object(
            body=image_file.read(),  # 바이너리 데이터를 읽음
            bucket=JOBONGER_IMAGE_DEMO,
            key=f"artwork/{str(uuid.uuid4())}.{extension}",
        )

        # 받은 이미지 url 을 기반으로 DB 에 저장하기.
        ArtWork.objects.create(
            artist_id=artist.id,
            title=title,
            description=description,
            image_url=image_url,
            material=material,
            size=size,
            year=year,
        )
        return Response({}, status=status.HTTP_200_OK)
