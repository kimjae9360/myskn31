__version__ = 0.1 # 변수

def plus(num1, num2):
    return num1 + num2

def minus(num1, num2):
    return num1 - num2

def multiply(num1, num2):
    return num1 * num2

def divid(num1, num2):
    return num1 / num2

# 실행코드
# result = minus(10,5)
# print(result)

# 실행코드 -> main 모듈로 실행될때만 실행되도록 처리
print(__name__)
if __name__ == "__main__": # 이걸 해줘야 다른 곳에서 호출할 때 아래의 print 값이 나오지 않음
    result = minus(10, 5)  # 함수를 호출 -> 기본: 같은 모듈에 정의 된 함수를 호출
    print(result)



# python calc.py

