build-test:
	docker build --platform linux/amd64 -t timex-tailwind . -f docker/production/Dockerfile

push-test:
	docker save -o ./timex-tailwind.tar timex-tailwind && scp ./timex-tailwind.tar ubuntu@172.16.2.47:/home/ubuntu/deploy/front-new

build-prod:
	cd ..

push-prod: