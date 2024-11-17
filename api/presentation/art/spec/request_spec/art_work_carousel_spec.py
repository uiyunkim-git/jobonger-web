from rest_framework import serializers


class ArtWorkCarouselRequestSpec(serializers.Serializer):
    art_work_id_list = serializers.ListSerializer(child=serializers.IntegerField(), allow_empty=False)
