import boto3
from django.conf import settings

from common.stage import Stage


class S3Manager:
    def __init__(self):
        self._client = boto3.client(
            "s3",
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
            region_name="ap-northeast-2",
        )

    def upload_object(self, body, bucket: str, key: str):
        # "https://jobonger-image-demo.s3.ap-northeast-2.amazonaws.com/artwork/poby_dog.png"
        url = f"https://{bucket}.s3.ap-northeast-2.amazonaws.com/{key}"

        if Stage.is_prod():
            self._client.put_object(
                Body=body,
                Bucket=bucket,
                Key=key,
            )
        return url
