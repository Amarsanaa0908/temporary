build-test:

push-test:

build-prod:
	docker build --platform linux/amd64 -t timex-frontnew . -f docker/production/Dockerfile

push-prod:
	docker save -o ./timex-tailwind.tar timex-frontnew && scp ./timex-tailwind.tar ubuntu@172.16.2.47:/home/ubuntu/deploy/front-new