# python-dotenv란?

- Python 애플리케이션 실행 시 **민감한 설정값(비밀번호, API Key, DB 접속 정보 등)을 코드와 분리**하여 관리하도록 도와주는 라이브러리이다.
- `.env` 파일에 저장된 설정 값을 **운영체제 환경변수(Environment Variable)** 로 자동 등록해 사용할 수있도록 한다.
- 오픈소스 프로젝트에서 **보안**과 **설정 관리 편의성**을 위해 널리 사용됨

- **설치**
```bash
pip install python-dotenv
```

# `.env` 파일 작성 규칙
- 환경변수로 등록할 값들을 등록하는 text 파일. 
- 파일 이름: `.env` (보통 루트 디렉터리에 위치)
- 변수 설정 포맷: `변수명=값`
- 한 줄에 하나씩 작성한다.

```bash
API_KEY=1234567890abcdef
DB_HOST=localhost
DB_USER=admin
DB_PASSWORD=secret
```

- 프로젝트를 Git 등 VCS에 공유할 때 **민감 정보를 포함하면 절대 안 된다** 그래서 `.gitignore`에 `.env` 파일을 등록하는 것을 권장한다.

# Python 코드에서 사용

```python
from dotenv import load_dotenv
import os

# .env 파일 내용을 시스템 환경변수로 로드
load_dotenv()

api_key = os.getenv("API_KEY")
print(api_key)
```

- `load_dotenv()`가 실행될 때 `.env` 파일 내용이 `os.environ`에 등록됨
- 이후 `os.getenv("키이름")` 또는 `os.environ["키이름"]`으로 호출 해서 사용할 수 있다.
- `load_dotenv()` 호출 시 현재 디렉토리에 `.env`가 없으면 상위 디렉토리를 찾는다.
- 특정 경로의 `.env` 파일 지정 가능
    - 환경변수파일이 다른 workspace에 있거나 파일명이 `.env`가 아닐 경우 직접 경로를 지정한다.
    - `load_dotenv(dotenv_path=r'c:\env\.myenv')`


---

