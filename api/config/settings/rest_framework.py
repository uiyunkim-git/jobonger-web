"""
    참조 문서
     - https://www.django-rest-framework.org/api-guide/settings/
     - https://drf-spectacular.readthedocs.io/en/latest/
     - https://techblog.yogiyo.co.kr/django-rest-framework-api-document-generator-feat-drf-spectacular-585fcabec404
"""

# DRF Spectacular
REST_FRAMEWORK = {
    # YOUR SETTINGS  drf의 schema 클래스를 drf-specacular의 AutoSchema로 교체해줍니다.
    'DEFAULT_SCHEMA_CLASS': 'drf_spectacular.openapi.AutoSchema',
}
SPECTACULAR_SETTINGS = {
    'TITLE': "알잘딱깔쎈",
    'DESCRIPTION': """알잘딱깔쎈""",
    'VERSION': '1.0.0',
    # OTHER SETTINGS
    'COMPONENT_SPLIT_REQUEST': True,
}
