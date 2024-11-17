from rest_framework import serializers


class ArtWorkUploadRequestSpec(serializers.Serializer):
    artist_name = serializers.CharField()
    title = serializers.CharField()
    description = serializers.CharField()

    material = serializers.CharField()
    size = serializers.CharField()
    year = serializers.IntegerField()

    image_file = serializers.FileField()
