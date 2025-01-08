from django.db import models


class Artist(models.Model):
    id = models.BigAutoField(primary_key=True)
    name = models.CharField(max_length=255, null=True)

    class Meta:
        db_table = "artist"


class ArtWork(models.Model):
    id = models.BigAutoField(primary_key=True)
    artist = models.ForeignKey('Artist', on_delete=models.DO_NOTHING, help_text="작가")
    title = models.CharField(max_length=255, null=True)
    description = models.CharField(max_length=255, null=True)
    image_url = models.CharField(max_length=1024, null=True)

    material = models.CharField(max_length=255, null=True)
    size = models.CharField(max_length=255, null=True)
    year = models.IntegerField(null=True)

    width = models.IntegerField(null=True)
    height = models.IntegerField(null=True)

    class Meta:
        db_table = "art_work"
