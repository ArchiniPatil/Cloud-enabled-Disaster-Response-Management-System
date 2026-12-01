# AWS Services Used in the Disaster Response System

The academic deployment runs in `ap-southeast-2` (Sydney). This document describes where each AWS service is used in the product: frontend, backend, database, security, notifications, monitoring or analytics.

## Services used

| AWS service used | What the service is | Where it works in the project / real functionality | How it was implemented in AWS Console |
|---|---|---|---|
| CloudFormation / CDK | AWS infrastructure deployment service | Deploys and updates the complete academic environment. | CloudFormation → Stacks → `DisasterResponse-academic` |
| Amplify Hosting | Managed frontend hosting and HTTPS delivery | **Frontend:** serves Citizen, Authority, Rescuer and Admin interfaces. | Amplify → Apps → app → `dev` branch |
| API Gateway HTTP API | Managed public API gateway | **Frontend/backend:** receives secure requests for login, incidents, assignments, resources and administration. | API Gateway → APIs → HTTP API → Routes/Stages |
| VPC | Private networking service | **Infrastructure/security:** keeps application and database traffic inside controlled network boundaries. | VPC → Your VPCs → project VPC → Subnets/Route tables |
| NAT Gateway | Private-subnet outbound gateway | **Backend infrastructure:** gives private services controlled outbound access without public IPs. | VPC → NAT Gateways |
| Application Load Balancer | HTTP traffic distribution service | **Backend:** forwards gateway traffic to healthy private API tasks. | EC2 → Load Balancers → project internal ALB |
| ECS / Fargate | Managed container runtime | **Backend:** runs the Disaster Response API service. | ECS → Clusters → service → Tasks/Services |
| ECR | Container image registry | **Backend deployment:** stores the image used by the API container. | ECR → Repositories → project image repository |
| RDS PostgreSQL/PostGIS | Managed relational and geospatial database | **Database:** stores users, incidents, jurisdictions, teams, assignments, resources, locations, notifications and audit history. | RDS → Databases → project PostgreSQL instance |
| Cognito | Managed identity service | **Authentication:** handles citizen registration, invitations, verification, MFA, login and recovery. | Cognito → User pools → project user pool |
| Lambda | Serverless compute service | **Backend operations:** runs migrations, administrator bootstrap and worker processing. | Lambda → Functions → migrator/worker functions |
| S3 | Object storage service | **Evidence/analytics:** stores private incident attachments and de-identified exports. | S3 → Buckets → Evidence/Analytics buckets |
| SNS | Publish/subscribe messaging service | **Notifications/events:** publishes incident events and operational alerts. Direct SMS is disabled. | SNS → Topics → `IncidentEvents` / `OperationalAlerts` |
| SQS | Durable message queue | **Backend processing:** buffers events and notification jobs for reliable worker processing. | SQS → Queues → `EventQueue` |
| SQS Dead-Letter Queue | Failed-message queue | **Operations:** isolates messages that repeatedly fail. | SQS → Queues → `DeadLetters` |
| EventBridge Scheduler | Scheduled invocation service | **Automation:** triggers worker processing for deadlines, escalation, cleanup, notifications and exports. | EventBridge → Scheduler → project schedule |
| Amazon Location | Maps, places and routing service | **Location features:** supports address search, map display and route calculation. | Amazon Location → Maps / Place indexes / Route calculators |
| Secrets Manager | Managed secret storage | **Security:** protects database credentials and application/session secrets. | Secrets Manager → Secrets → project secrets |
| IAM | AWS permissions service | **Security:** separates API, worker, migration, scheduler and deployment permissions. | IAM → Roles → project service roles |
| CloudWatch | Monitoring, logging and alarms | **Operations:** records API/container/worker logs and supports queue, worker, API and database alarms. | CloudWatch → Log groups / Alarms / Dashboards |
| AWS Budgets | Cost alert service | **Cost control:** sends threshold notifications; it does not stop resources. | Billing → Budgets → academic project budget |
| Glue | Analytics catalog service | **Analytics:** catalogs daily incident, team and resource datasets. | Glue → Data Catalog → Databases/Tables |
| Athena | Serverless SQL analytics service | **Analytics:** queries de-identified operational data for historical metrics. | Athena → Query editor → `response-academic` workgroup |

## Services intentionally not used or disabled

| Service/capability | Reason |
|---|---|
| Direct SNS SMS delivery | Disabled to avoid spending. It also requires verified recipients, sender/template registration, provider permissions and India DLT requirements. |
| SES incident email | Supported by the code but disabled because no verified `EMAIL_FROM` sender is configured. Cognito identity emails are separate and remain active. |
| CodePipeline / CodeBuild | Optional pipeline resources are not enabled; frontend publication and coordinated deployment are manual. |
| Browser push notifications | Not implemented; the application uses in-app notifications and polling. |
| Route 53 custom domain | No custom domain was required; default Amplify and API Gateway HTTPS hostnames are used. |
| Official emergency-service APIs | Require external agency authorization, contracts, APIs and operational governance. |
| Real emergency phone dispatch | Not used; the system is an academic coordination platform and does not contact official services. |

## Scope note

The AWS stack supports an academic demonstration. Infrastructure creation does not by itself prove provider delivery, disaster recovery, sustained-load capacity or official emergency-service readiness.
