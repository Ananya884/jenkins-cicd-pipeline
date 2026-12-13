# Jenkins CI/CD Pipeline for a Node.js App

DevOps Internship Task 2: a Jenkins pipeline that builds, tests and deploys a Node.js app with Docker.

## How it works

Git push -> Jenkins notices the change -> Build -> Test -> Docker Build -> Deploy

- Jenkins runs on an AWS EC2 server (Ubuntu) with Java 21, Node.js and Docker installed.
- The `Jenkinsfile` is a declarative pipeline stored in this repo.
- Jenkins checks GitHub every minute (`pollSCM`) and starts a build when there is a new commit.

## Stages

| Stage | What it does |
|---|---|
| Build | Installs packages with `npm ci` |
| Test | Runs `npm test` |
| Docker Build | Builds the image `jenkins-demo-app` (tagged with the build number and `latest`) |
| Deploy | Replaces the old container, runs the new one on port 3000, then checks `/health` |

## Files

- `Jenkinsfile` - the pipeline
- `app.js` - web server with `/` and `/health`
- `test/app.test.js` - automated test
- `Dockerfile` - builds the image

## Jenkins setup

1. Launched an EC2 Ubuntu server and opened ports 22, 8080 and 3000.
2. Installed Java 21, Node.js, Docker and Jenkins.
3. Gave the `jenkins` user access to Docker.
4. Created a Pipeline job that reads the `Jenkinsfile` from this repo (Pipeline script from SCM, branch `main`) with Poll SCM enabled.

## Screenshots

Build 1: all stages green

![Stage view](screenshots/stage-view.png)

Console output

![Console](screenshots/console-output.png)

App deployed by Jenkins

![App](screenshots/app-running.png)

After a new commit, Jenkins started build 2 by itself

![Builds 1 and 2](screenshots/stage-view-2.png)

![Version 2](screenshots/app-version-2.png)
