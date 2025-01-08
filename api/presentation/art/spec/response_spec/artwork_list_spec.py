from rest_framework import serializers


class ArtistItem(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()


class ArtistWorkItem(serializers.Serializer):
    id = serializers.IntegerField()
    artist = ArtistItem()

    title = serializers.CharField()
    description = serializers.CharField()
    image_url = serializers.CharField()

    material = serializers.CharField()
    size = serializers.CharField()
    year = serializers.IntegerField()

    width = serializers.IntegerField(allow_null=True)
    height = serializers.IntegerField(allow_null=True)


class ArtWorkListResponseSpec(serializers.Serializer):
    art_work_list = serializers.ListSerializer(child=ArtistWorkItem())
