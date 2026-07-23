# Model I/O

- **Model I/O는 언어 모델(LLM)에 입력을 전달하고, 생성된 출력을 처리하는 과정과 이를 구성하는 요소들을 의미한다.**
- LangChain에서는 주로 **프롬프트 템플릿**(**Prompt Template**), **언어 모델**(**Language Model**), **출력 파서**(**Output Parser**)를 사용하여 Model I/O를 구성한다.

## Model I/O 구성 요소

### 프롬프트 템플릿 (Prompt Template)

- LLM에 전달할 프롬프트를 생성하는 역할을 한다.
- 사용자 입력과 고정된 템플릿을 결합하여 일관된 형식의 프롬프트를 생성한다.
- 프롬프트를 구조화하여 모델이 원하는 방식으로 응답하도록 유도한다.

### 대형 언어 모델 (LLM - Large Language Model)

- 입력된 프롬프트를 기반으로 텍스트를 생성하거나 입력 내용을 분석하여 결과를 생성한다.
- OpenAI의 GPT, Anthropic의 Claude, Google의 Gemini 등이 대표적인 언어 모델이다.
- Langchain은 LLM 연동 API를 제공한다.

### 출력 파서 (Output Parser)

- 언어 모델의 출력을 원하는 형식으로 변환하는 역할을 한다.
- 텍스트 응답에서 필요한 정보를 추출하거나 JSON, Pydantic 객체 등 구조화된 데이터로 변환할 수 있다.
- 출력 데이터를 정제하고 후처리하여 다음 단계에서 활용하기 쉽도록 만든다.

![model id](figures/model_io.jpg)

---

# Chatbot 서비스 사용과 LLM API 사용의 차이

ChatGPT나 Claude 챗봇 서비스를 사용하는 것과 GPT 5.5 모델 또는 Opus 4.8 와 같은 LLM 모델을 API를 이용해 사용하는 것의 차이는 다음과 같이 정리할 수 있다.

| 구분        | Chatbot서비스 사용       | LLM API 사용 |
| --------- | ---------------- | ------------- |
| 대상        | 일반 사용자           | 개발자           |
| 목적        | AI를 바로 사용        | AI를 서비스에 내장   |
| 인터페이스     | 웹/앱              | 프로그래밍 코드      |
| 사용자 제어 수준     | 제한적       | 매우 높음         |
| 비용        | 구독료(Plus, Pro 등) | 사용량 기반 과금     |
| 개발 가능성    | 없음               | 가능            |
| 시스템 프롬프트  | 일부만 가능           | 완전 제어         |
| 외부 시스템 연동 | 제한적              | 자유롭게 가능       |

**ChatGPT와 같은 LLM 기반 Chatbot는 완성된 AI 서비스**이고, **OpenAI GPT 5.5 같은 API는 단순히 응답을 생성해 주는 LLM 모델을 이용해 AI 서비스를 만들기 위한 것**이다.

---

# OpenAI 모델 사용
- https://platform.openai.com
  
## 결제
1. 로그인 후 Billing 페이지로 이동.
   - **신용카드가 등록된 경우 바로 충전할 수 있다.**
   - setting -> Billing
  
   ![openai_payment.png](figures/openai_payment.png)
   - 금액 입력 후 `continue`
   - 다음 페이지에서 세금 포함 결제 금액 나오면 `Confirm`  한다.

2. 신용카드 등록
   - Payment methods 탭을 선택하고 카드를 등록한다. 
   
   ![openai_payment2.png](figures/openai_payment2.png)

   - 등록이 끝나면 최초 구매를 진행한다. $5 ~ $100 사이의 금액을 선택할 수 있다.
   - 자동 충전을 설정하고 싶다면 automatic recharge 를 활성화 하고 아래 추가 설정에 입력한다. 
     - 자동 충전은 특정 금액 이하로 떨어지면 자동으로 충전한다. (**비활성화**) 
  
   ![openai_payment3.png](figures/openai_payment3.png)
   
3. 수동으로 **추가 결제하기**
   - Billing 페이지의 Overview에서 `Add to credit balance` 를 클릭한 뒤 금액을 입력하고 결제한다.

## 사용량 확인
- profile/설정 -> Usage 에서 확인

---

## API Key 생성
  
![openai_create_apikey.png](figures/openai_create_apikey.png)

- 로그인 -> Dashboard -> API Keys -> Create New Secreat Key
> Settings -> API Keys

## API Key 등록
- 환경변수에 등록
  - 변수이름: OPENAI_API_KEY
  - 값: 생성된 키
- dotenv를 이용해서 load
  - Working directory에  `.env` 파일 생성하고 `OPENAI_API_KEY=생성된키` 추가한다.
  - load_dotenv() 호출 하면 .env 파일에 있는 값을 읽은 뒤 환경변수로 등록한다.
- **주의**
  - 생성된 API Key는 노출되면 안된다.
  - API Key가 저장된 파일(코드나 설정파일)이 github에 올라가 공개되서는 안된다.

## 사용 비용 확인
- settings -> Usage 에서 확인

## OpenAI LLM 모델들
-  OpenAI LLM 모델: https://platform.openai.com/docs/models
-  모델별 가격: https://platform.openai.com/docs/pricing
-  토큰사이즈 확인: https://platform.openai.com/tokenizer
   -  1토큰: 영어 3\~4글자 정도, 한글: 대략 1\~2글자 정도
   -  모델이 업데이트 되면서 토큰 사이즈도 조금씩 커지고 있다.

---

## OpenAI 를 연동하기 위한 package 설치
```bash
pip install langchain-openai -qU
```

- OpenAI 자체 라이브러리 설치
    - `pip install openai -qU`
    - langchain-openai를 설치하면 같이 설치 된다.

---

## OpenAI Library 를 이용한 API 호출

---

## Langchain을 이용한 OpenAI API 호출

- **ChatOpenAI**
    - chat (대화-채팅) 기반 모델 model.
    - Default 로 gpt-3.5-turbo 사용
    - llm 전달 입력과 llm 응답 출력 타입:  Message
- **Initializer 주요 파라미터**
    -  **model**
        -  사용할 openai 모델 지정
    -  **temperature**
        -  llm 모델의 출력 무작위성을 지정한다. 
        -  0 ~ 2 사이 실수를 설정하며 클 수록 무작위성이 커진다. 기본값: 0.7
        -  정확한 답변을 얻어야 하는 경우 작은 값을 창작을 해야 하는 경우 큰 값을 지정한다.
           -  정확한 답변: 0.0 ~ 0.3
           -  일반 챗봇: 0.5 ~ 0.8
           -  창작: 1.0 이상
    - **max_tokens**:
        - llm 모델이 응답할 최대 token 수.
        - gpt-5 모델은 추론과정을 거칠 수있고 이 경우 토큰을 소비한다. 그래서 max_tokens를 너무 작게 잡으면 응답이 안올 수있다.
    - **api_key**
        - OpenAI API key를 직접 입력해 생성시 사용.
        - API key가 환경변수에 설정 되있으면 생략한다. 
    - **OpenAI GPT-5 계열 모델 파라미터**
        - **reasoning_effort**
            - 모델의 추론 강도
            - None, "low", "medium", "high", "xlarge"
        - **verbosity**
            - 응답 길이 제어.
            - "low", "medium", "high"
-  메소드
    - **`invoke(message)`** : LLM에 프롬프트 메세지를 전달하며 LLM의 응답을 반환한다.

---

# Hugging Face 모델 사용

## Local 에 설치된 모델 사용
- HuggingFacePipeline 에 Model id를 전달해 Model객체를 생성한다.
- huggingface transformers 라이브러리를 이용해 model을 생성 한 뒤 HuggingFacePipeline 에 넣어 생성한다.
- 모델이 local에 없는 경우 다운로드 받는다.

### HuggingFace 모델을 사용하기 위한 package 설치
```bash
pip install langchain-huggingface transformers torch -qU
```
- nvidia GPU가 있는 경우 `torch cuda`  버전을 먼저 설치하고 `langchain-huggingface`를 설치 해야 한다. 아니면 `torch cpu` 버전이 설치된다.

---

# Anthropic의 Claude 모델 사용

- Anthropic사의 Claude 모델은 (성능 순으로) **Haiku, Sonnet, Opus** 세가지 모델이 있다.  
- [Anthropic사 사이트](https://www.anthropic.com/)
- [Claude 서비스 사이트](https://claude.ai)
- API 가격: https://docs.anthropic.com/en/docs/about-claude/pricing
- Langchain으로 Anthropic claude 모델 사용: https://python.langchain.com/docs/integrations/chat/anthropic/

## API Key 발급받기
1. https://console.anthropic.com/ 이동 후 가입한다.
2. 로그인 하면 Dashboard로 이동한다. Dashbord에서 `Get API Keys`를 클릭해 이동한다.

<img src="figures/anthropic_apikey1.png" width="640">

3. Create key 클릭해서 API Key를 생성한다.

4. 생성된 API Key를 복사한 뒤 저장. (다시 볼 수 없다.)
   - 환경변수에 등록
      - 변수이름: ANTHROPIC_API_KEY
      - 값: 생성된 키

## 결제 정보 등록 및 결제 (최소 $5)
   - Settings -> Billing 

<img src="figures/anthropic_apikey3.png" height="480">

  - 설문조사 후 카드 등록한다.



---

## Anthropic의 Claude 모델 사용
- 모델 확인: https://docs.anthropic.com/en/docs/about-claude/models

---

### Claude 모델 사용을 위한 package 설치

```bash
pip install langchain-anthropic -qU
```
- `anthropic`package도 같이 설치 된다.

---

### Langchain-antropic 사용

---

# Gemini
- 모델: https://ai.google.dev/gemini-api/docs/models?hl=ko
- 가격정책: https://ai.google.dev/gemini-api/docs/pricing?hl=ko

## API Key 생성

1. https://aistudio.google.com/api-keys
    - 연결 후 로그인(구글계정)
2. `API Key 만들기` 선택
   
    ![img](figures/gemini_api1.png)

3. `키이름 지정`하고 `가져온 프로젝트 선택`에서 프로젝트 선택(없으면 만든다) 하고 키 만들기
4. 키가 생성되면 왼쪽에 복사 아이콘을 클릭하면 키가 복사된다.

## 환경변수
- `GOOGLE_API_KEY` 환경변수에 생성된 API Key를 등록한다.
## 설치
- `pip install langchain_google_genai`

---

---

## 📘 [이론 보강] LLM 추론 파라미터 및 구조 이해

### 1. LLM 추론 파라미터의 작동 원리
LLM이 답변을 생성할 때, 내부적으로는 '다음에 올 단어(Token)의 확률 분포'를 계산합니다. 이 확률을 어떻게 샘플링할지 결정하는 것이 아래 파라미터들입니다.
- **Temperature (온도)**: 확률 분포를 평탄하게 할지, 날카롭게 할지 결정합니다. 
  - `낮은 값(예: 0.1)`: 확률이 가장 높은 단어만 선택(Greedy). 코딩, 수학, 사실 기반 질문에 적합.
  - `높은 값(예: 0.8)`: 확률이 낮은 단어도 가끔 선택. 창의적인 글쓰기, 아이디어 발상에 적합.
- **Top-p (Nucleus Sampling)**: 확률이 높은 순으로 단어를 정렬한 뒤, 누적 확률이 p(예: 0.9)가 될 때까지의 단어들 집합(Nucleus) 안에서만 샘플링합니다. 이상한 단어가 선택되는 것을 막아줍니다.
- **Top-k**: 확률이 가장 높은 상위 k개의 단어 후보만 남기고 나머지는 버리는 방식입니다. Top-p와 함께 사용하여 응답의 일관성을 높일 수 있습니다.

### 2. Chat Model의 메시지 구조 (ChatML)
기존의 Text LLM은 단순히 "앞 문장에 이어지는 텍스트를 생성"했지만, 최근의 Chat Model들은 **역할(Role)**이 부여된 메시지 리스트를 입력으로 받습니다.
- **System Message (시스템 메시지)**: AI의 페르소나, 규칙, 제약 사항을 정의합니다. (예: "너는 친절한 고객 센터 상담원이다.")
- **Human Message (사용자 메시지)**: 사용자가 입력한 질문이나 지시문입니다.
- **AI / Assistant Message (AI 메시지)**: 이전 대화에서 AI가 생성했던 답변입니다. 대화의 문맥(Context)을 유지하기 위해 사용됩니다.

### 3. 토크나이저(Tokenizer)와 과금 원리
- **Token(토큰)**: LLM이 텍스트를 인식하고 처리하는 기본 단위입니다. 하나의 단어가 1개의 토큰일 수도 있고, 여러 개의 토큰으로 쪼개질 수도 있습니다. (예: 'hamburger' -> 'ham', 'bur', 'ger')
- **언어별 차이**: 보통 영어는 1토큰이 3~4글자(약 0.75단어) 정도이지만, 한국어는 토크나이저의 학습 방식에 따라 1토큰이 1글자가 되거나 더 비효율적으로 쪼개질 수 있습니다. 이 때문에 동일한 분량의 글이라도 한국어 처리 비용(Token Cost)이 영어보다 높게 청구됩니다.


---

