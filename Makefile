.PHONY: help up down restart logs ps clean

help:
	@echo "GateKeeper commands:"
	@echo ""
	@echo "make up        - Start containers"
	@echo "make down      - Stop containers"
	@echo "make restart   - Restart containers"
	@echo "make logs      - Show container logs"
	@echo "make ps        - Show running containers"
	@echo "make clean     - Remove containers and volumes"


up:
	docker compose up -d


down:
	docker compose down


restart:
	docker compose restart


logs:
	docker compose logs -f


ps:
	docker compose ps


clean:
	docker compose down -v