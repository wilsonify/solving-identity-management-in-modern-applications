FROM python:3.12-slim
WORKDIR /app
RUN pip install --no-cache-dir --only-binary :all: \
    pytest==8.3.4 \
    pytest-timeout==2.3.1 \
    requests==2.32.3
COPY test_integration.py .
RUN useradd --create-home --shell /usr/sbin/nologin appuser && chown -R appuser /app
USER appuser
CMD ["pytest", "-v", "--maxfail=1", "--disable-warnings"]
