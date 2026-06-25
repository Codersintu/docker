## Manual Installation
-- Install nodejs locally
-- clone the repo
-- install dependencies(npm install)
-- start the DB locally
   docker run -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres

   Go to supabase and get urself a new DB

-- change the .env file and update ur DB credentials
-- npx prisma migrate
-- npx prisma generate
-- npm run build
-- npm run start


## Docker installation 
--> Install docker 
--> create Dockerfile in main root
--> start postgres by running this cmd
 docker run -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres

--> Build the Image by running this cmd:
 docker build --network=host -t backend-proejct .
--> start the Image by running this cmd:
 docker run -p 3000:3000 backend-proejct


## Docker-compose Installation Steps:
1) Install Docker ,Docker compose
2) Run `Docker-compose up`