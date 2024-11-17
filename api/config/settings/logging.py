import logging


class CustomFormatter(logging.Formatter):
    def format(self, record):
        if hasattr(record, 'extra_data'):
            extra_data = record.extra_data
            extra_info = ' | '.join(f'{key}: {value}' for key, value in extra_data.items())
            record.msg += ' | ' + extra_info
        return super().format(record)


# logging
LOGGING = {
    'version': 1,
    # 기존의 로깅 설정을 비활성화 할 것인가?
    'disable_existing_loggers': False,
    # 포맷터
    # 로그 레코드는 최종적으로 텍스트로 표현됨
    # 이 텍스트의 포맷 형식 정의
    # 여러 포맷 정의 가능
    'formatters': {
        'default': {
            '()': CustomFormatter,
            'format': '[%(asctime)s] %(levelname)s in %(module)s: %(message)s',
        }
    },
    # 핸들러
    # 로그 레코드로 무슨 작업을 할 것인지 정의
    # 여러 핸들러 정의 가능
    'handlers': {
        # 로그 파일을 만들어 텍스트로 로그레코드 저장
        'file': {
            'level': 'DEBUG',
            'class': 'logging.handlers.RotatingFileHandler',
            'filename': './logs/pyadmin_server.log',
            'formatter': 'default',
        },
        # 콘솔(터미널)에 출력
        'console': {
            'level': 'DEBUG',
            'class': 'logging.StreamHandler',
            'formatter': 'default',
        },
    },
    # 로거
    # 로그 레코드 저장소
    # 로거를 이름별로 정의
    'loggers': {
        'app': {
            'handlers': ['file', 'console'],
            'level': 'DEBUG',
        },
    },
    'root': {
        'handlers': ['file', 'console'],
        'level': 'INFO',
    },
}
