---
title: QuickData Processor
summary: A serverless platform across AWS and Google Cloud that turns raw JSON and text into insights.
order: 2
tools: [AWS, GCP, Terraform, Firebase, Dialogflow, Looker Studio, Docker]
image: ./quickdata-processor.png
code: https://github.com/Jay-Kumar-Patel/QuickData-Processor
---

## What it does

Users can process their data on demand in three ways:

- **JSON to CSV:** conversion with AWS Glue
- **Text analysis:** finding named entities with Google's natural language tools, with results saved to S3
- **Word clouds:** generated on Cloud Run and shown in Looker Studio

## How it works

- **Sign-in:** three steps, using AWS Cognito, security questions and a math challenge
- **Virtual assistant:** Dialogflow and AWS Lambda answer questions and give task updates
- **Messaging:** Pub/Sub and Firestore connect users with support agents
- **Notifications:** AWS SNS sends emails for sign-ups, logins and finished tasks
- **Dashboard:** Looker Studio shows user feedback and word frequencies

## How it's deployed

The services are event-driven and ship as containers. Terraform makes the setup repeatable across both clouds.
