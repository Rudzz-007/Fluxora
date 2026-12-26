FROM apache/kafka:3.9.1 AS kafka
FROM python:3.12-slim-bookworm
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 MALLOC_ARENA_MAX=2 KAFKA_HOME=/opt/kafka PATH="/usr/lib/postgresql/15/bin:${PATH}"
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openjdk-17-jre-headless redis-server nginx postgresql-15 ca-certificates && rm -rf /var/lib/apt/lists/* && useradd -m -u 10001 fluxora
COPY cloud/requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt
COPY --from=kafka /opt/kafka/libs/ /opt/kafka/libs/
COPY cloud/ cloud/
COPY demand.py shared_cache.py inventory.py accounts.py retail.json api.py engine.py assignment.py broker.py portable.py fairness.py journal.py catalog.json weights.json ./
COPY dist/ dist/
USER fluxora
EXPOSE 10000
CMD ["python","cloud/start.py"]
