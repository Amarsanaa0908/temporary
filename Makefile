build-test:
	docker build --platform linux/amd64 -t timex-frontend . -f docker/test/Dockerfile
push-test:
	docker save -o ./timex-frontend.tar timex-frontend && scp ./timex-frontend.tar ubuntu@172.16.2.47:/home/ubuntu/deploy/front

build-prod:
	docker build --platform linux/amd64 -t timex-frontend . -f docker/production/Dockerfile
push-prod:
	docker save -o ./timex-frontend.tar timex-frontend && scp ./timex-frontend.tar timex@172.16.2.26:/home/timex/deploy/front
	