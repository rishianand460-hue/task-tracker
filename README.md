# Task Tracker — AWS Deployment Practice

A deliberately small full-stack-style web application for learning deployment fundamentals.

## What the application does

- Add a task
- View all tasks
- Mark a task complete or incomplete
- Delete a task
- Store tasks in SQLite so data survives application restarts when the Docker volume is retained
- Expose a simple health endpoint at `/health`

## Technology

- Python 3.12
- Flask 3.1.2
- SQLite (Python standard library)
- HTML, CSS, JavaScript
- Docker and Docker Compose

## Run locally without Docker

Requirements: Python 3.12 or newer.

### Windows PowerShell

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -c "from app import initialize_database; initialize_database()"
python app.py
```

Open http://localhost:5000

If PowerShell blocks virtual-environment activation, use the venv interpreter directly:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -c "from app import initialize_database; initialize_database()"
.\.venv\Scripts\python.exe app.py
```

## Run with Docker Compose

Requirements: Docker Desktop with Docker Compose.

From this project folder:

```powershell
docker compose up --build -d
docker compose ps
```

Open http://localhost:5000

Check application health:

```powershell
Invoke-RestMethod http://localhost:5000/health
```

View logs:

```powershell
docker compose logs -f
```

Stop the application (keeps the named data volume):

```powershell
docker compose down
```

Stop and DELETE the database volume (this permanently deletes saved practice tasks):

```powershell
docker compose down -v
```

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task; JSON body: `{"title":"Learn AWS"}` |
| PATCH | `/api/tasks/1` | Set completion; JSON body: `{"completed":true}` |
| DELETE | `/api/tasks/1` | Delete a task |
| GET | `/health` | Health check |

## Project map

```text
task-tracker-aws-practice/
├── app.py              # Flask application and API routes
├── templates/
│   └── index.html      # Page structure
├── static/
│   ├── app.js          # Browser behavior and API calls
│   └── style.css       # Page styling
├── requirements.txt    # Python dependencies
├── Dockerfile          # Instructions to build the application image
├── compose.yaml        # Runs the app container and persistent data volume
├── .dockerignore       # Files excluded from Docker build context
└── README.md           # Setup and learning instructions
```

## Learning deployment plan

1. Inspect the project and understand the request/data flow.
2. Run it locally and test each feature.
3. Understand the Dockerfile and Compose configuration.
4. Build and run it in Docker locally.
5. Push the source to GitHub.
6. Create and secure an AWS EC2 Linux instance.
7. Install Docker on EC2 and deploy the application.
8. Add a reverse proxy and HTTPS after the basic deployment works.
9. Review logs, persistence, backups, security and AWS costs.

## Important notes

- This is a learning application, not a production-ready business system.
- SQLite is intentionally used to keep the first deployment simple. For a larger multi-user production system, evaluate a managed database such as Amazon RDS.
- Do not expose SSH (port 22) to the entire internet. Restrict it to your current public IP.
- Do not commit secrets or `.env` files to Git.
- The Compose file publishes port 5000 for local practice. On AWS, we will later restrict public access and place a reverse proxy in front.
- Stop or terminate AWS resources when practice is finished to avoid ongoing charges. Persistent storage and public IP resources may still incur charges depending on configuration.
