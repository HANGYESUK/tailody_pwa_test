# 빌드 환경
FROM node:16-alpine as build

# 작업 디렉토리 설정
WORKDIR /app

###### 프론트 빌드 이후 사용 ######

# package 설저 복사
# COPY apps/project_ph/package*.json ./
# RUN npm ci

# 소스 코드 복사
# COPY apps/project_ph/ ./
# RUN npm run build

##########################


# 운영 환경
FROM nginx:alpine


# Nginx 설정 복사
COPY docker/apps/project_ph/nginx.conf /etc/nginx/conf.d/default.conf
# 빌드된 파일 복사
# COPY --from=build /app/build /usr/share/nginx/html
# 테스트 빌드 파일 복사 (실제 빌드 대신)
COPY test-build/ /usr/share/nginx/html/

# Cloud Run 환경 변수 설정
ENV PORT 8080
EXPOSE 8080

# 포트 환경변수 설정
CMD sed -i -e 's/$PORT/'"$PORT"'/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'