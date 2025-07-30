# 빌드 단계: pnpm을 사용하여 애플리케이션 빌드
FROM node:22-alpine as builder

# 빌드 시점 환경변수 선언
ARG VITE_API_URL=https://api.tailody.com
ARG VITE_API_TIMEOUT=5000
ARG VITE_API_RETRY_COUNT=1
ARG VITE_API_RETRY_DELAY=1000

# 환경변수를 빌드 환경에 설정
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_API_TIMEOUT=$VITE_API_TIMEOUT
ENV VITE_API_RETRY_COUNT=$VITE_API_RETRY_COUNT
ENV VITE_API_RETRY_DELAY=$VITE_API_RETRY_DELAY

# pnpm 설치
RUN corepack enable && corepack prepare pnpm@9.15.2 --activate

WORKDIR /app
# 모든 소스 코드 복사
COPY . .

# UI 패키지 빌드
WORKDIR /app/packages/ui
RUN pnpm install
RUN pnpm run build

# API 패키지 빌드
WORKDIR /app/packages/api
RUN pnpm install
RUN pnpm run build

# Application 빌드
WORKDIR /app/apps/tailody_hoteling
RUN pnpm install
RUN pnpm run build

# 실행 단계: 빌드 결과물만 가볍게 실행
FROM nginx:alpine

# Nginx 설정 파일 복사
COPY --from=builder /app/apps/tailody_hoteling/deploy/nginx.conf /etc/nginx/conf.d/default.conf

# 빌드 결과물을 Nginx 서버 디렉토리로 복사
COPY --from=builder /app/apps/tailody_hoteling/dist /usr/share/nginx/html

# Nginx 실행
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
