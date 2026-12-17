.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1337 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1337 demo

grafico:
	./bin/ara1337 grafico > assets/grafico.svg

serve:
	./bin/ara1337 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1337 grafico > /tmp/ara1337-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1337-grafico-check.svg
	./bin/ara1337 demo > /dev/null
	./bin/ara1337 archive exemplo/poemas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
