import os


class Stage:
    @classmethod
    def is_dev(cls):
        return os.environ['STAGE'] == "DEV"

    @classmethod
    def is_prod(cls):
        return os.environ['STAGE'] == "PROD"
