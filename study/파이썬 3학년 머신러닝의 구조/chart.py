import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# 1. 한글 폰트 및 시각화 테마 설정
plt.rcParams['font.family'] = 'Malgun Gothic' # Mac은 'AppleGothic'
plt.rcParams['axes.unicode_minus'] = False
sns.set_theme(style="whitegrid", rc={"axes.facecolor": "#F8F9FA", "figure.facecolor": "#FFFFFF"})
plt.rcParams['font.family'] = 'Malgun Gothic'

# 2. 데이터 불러오기
df = pd.read_csv('제9회_유권자의식조사_권역성별연령.csv')

# ==========================================
# ★ 궁극의 해결책: 강제 이름표 덮어씌우기 ★
# 엑셀의 지저분한 이름표를 모두 무시하고, 9개 기둥에 새로운 이름을 부여합니다.
# ==========================================
df.columns = [
    '구분', '세부분류', '조사완료수', '가중값적용수', 
    '기권의향률_pct', '정치무관심률_pct', '효능감_평균', '정책인지_평균', '공정선거인식_평균'
]

# 3. 데이터 분할
df_region = df[df['구분'] == '권역별'].copy()
df_gender = df[df['구분'] == '성별'].copy()
df_age = df[df['구분'] == '연령별'].copy()

# '세부분류' 컬럼의 이름을 각각의 표에 맞게 변경
df_region.rename(columns={'세부분류': '권역'}, inplace=True)
df_gender.rename(columns={'세부분류': '성별'}, inplace=True)
df_age.rename(columns={'세부분류': '연령대'}, inplace=True)

# 4. 2x2 캔버스 준비
fig, axes = plt.subplots(2, 2, figsize=(18, 14))
fig.suptitle('제9회 유권자의식조사 세부 그룹별 분석 대시보드', fontsize=24, fontweight='bold', y=0.96, color='#2C3E50')

# ==========================================
# [Plot 1] 좌측 상단: 권역별 기권의향률 (Bar Chart)
# ==========================================
df_region_sorted = df_region.sort_values('기권의향률_pct', ascending=False)
sns.barplot(data=df_region_sorted, x='권역', y='기권의향률_pct', palette='YlOrRd_r', ax=axes[0, 0])
axes[0, 0].set_title('권역별 기권의향률 현황', fontsize=16, fontweight='bold', pad=10)
axes[0, 0].tick_params(axis='x', rotation=45)
axes[0, 0].set_xlabel('')
axes[0, 0].set_ylabel('기권의향률 (%)')

# ==========================================
# [Plot 2] 우측 상단: 성별 정치무관심률 (Bar Chart)
# ==========================================
sns.barplot(data=df_gender, x='성별', y='정치무관심률_pct', palette={'남자': '#3498DB', '여자': '#E74C3C'}, ax=axes[0, 1])
axes[0, 1].set_title('성별 정치무관심률 차이', fontsize=16, fontweight='bold', pad=10)
axes[0, 1].set_xlabel('')
axes[0, 1].set_ylabel('정치무관심률 (%)')

# ==========================================
# [Plot 3] 좌측 하단: 연령대별 기권의향률 및 정치무관심률 (Line Chart)
# ==========================================
sns.lineplot(data=df_age, x='연령대', y='기권의향률_pct', marker='o', linewidth=3, markersize=10, 
             label='기권의향률', color='#E67E22', ax=axes[1, 0])
sns.lineplot(data=df_age, x='연령대', y='정치무관심률_pct', marker='s', linewidth=3, markersize=10, 
             label='정치무관심률', color='#7F8C8D', ax=axes[1, 0])
axes[1, 0].set_title('세대별 기권의향 및 정치무관심 추세', fontsize=16, fontweight='bold', pad=10)
axes[1, 0].set_xlabel('연령대')
axes[1, 0].set_ylabel('비율 (%)')

# ==========================================
# [Plot 4] 우측 하단: 연령대별 정치 효능감 평균 (Bar Chart)
# ==========================================
sns.barplot(data=df_age, x='연령대', y='효능감_평균', palette='crest', ax=axes[1, 1])
axes[1, 1].set_title('세대별 정치 효능감 평균 점수', fontsize=16, fontweight='bold', pad=10)
axes[1, 1].set_xlabel('연령대')
axes[1, 1].set_ylabel('효능감 점수 (5점 만점)')

# 전체 레이아웃 최적화
plt.tight_layout()
plt.show()