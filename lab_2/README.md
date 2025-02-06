# Lab 2: CRUD

## Introduction

In this assignment you will create a database schema and a web-based interface to interact with it. You may choose which technology/technologies you use, see the [example stacks](#example-stacks) at the end of this file for inspiration. 

**Tip:** This is one opportunity during your studies to learn a new language or framework, get out of your comfort zone! 

## Requirements
**You should work in pairs.** Use the designated [disscussion](https://www.canvas.umu.se/courses/17147/discussion_topics/400498) when looking for a partner.

Please note that these requirements allow for a great amount of freedom when designing your solution. We encourage you to think outside the box and to come up with interesting and original ideas!

### Web-Layer and Database
+ The user should be allowed to add, view, edit and delete data in some way through a web-based interface.
    + These operations must be implemented in the actual interface, input boxes for SQL are not acceptable implementations.
+ Your database must have at least one `constraint`.
+ Your schema should consist of at least 3 tables.
+ You should save any SQL that you create (like creating tables, triggers and adding constraints).
    + This is important for repeatability and grading.
+ You must create an ER diagram of your schema.
+ You may **not** use an ORM (*object-relational mapping*) to interact with your database.

### Video
+ You should create a advertisement video for your web app.
    + Aim to make something fun and interesting while conveying relevant information about your system. Ultimately, your goal should be to sell your system.
+ The video showcases the purpose of the app.
+ The video showcases how users interact with the app to create, read, update and delete data.
+ The video may use screenshots, screen-recordings.
+ The video is at least 1 minute, at most, 2 minutes.

## Submission

Before your presentation, you are to upload a zip file to 
[labres](https://webapps.cs.umu.se/labresults/v2/handin.php?courseid=526) that 
includes the following:
+ Your code (if using git, try not to upload your git repository).
+ The ER diagram of your schema as an image (`png`, `jpg`, `svg`)
+ Your advertisement video (`mp4`)
    + Alternatively: Upload your video to a service like YouTube and include a 
    link in a `README.md` file

If working in pairs, only one of you have to submit your solution. However, make
sure to add the other student to the submission when handing in.

## Demonstration

To pass, you must demonstrate this interface and implementation in front of one 
of the TAs during either one of the lab or tutoring sessions. If you plan to demonstrate, tell us 
when signing up on 
[Tutorqueue](https://webapps.cs.umu.se/tutorqueue/session.php?session=259).
During the demonstration, you must be prepared to show your ER diagram and to
demonstrate that your solution fulfills the requirements specified above. 

Refer to the [assignment overview](../README.md) for presentation deadline. 
The date specified is the **last** date to present your solution. **NOTE:** 
Everyone will not be able to present on the last day as there are many students
and time is limited, make sure to keep this in mind in your planning.

## Examples/Base Solution
You may use the examples in the [examples](examples/) directory as a base for 
your solution, but for your own progression it is better that you design a 
solution from the ground up. The [examples](examples/) directory contains a 
Python example, and a PHP example.

### Unsure where to begin?
If you are unsure to begin, we recommend to download and try the 
[python example](examples/python_example/). The 
[`README.md`](examples/python_example/README.md) file in that directory contains 
links and instructions you can follow to get started developing a Python3/Flask 
application.

# Example Stacks
The following list shows example stacks of technologies that could be used to 
solve the assignment. It is not required, but highly recommended that your 
solution includes a REST API.

## Database Backend
* [PostgreSQL](https://www.postgresql.org/)
* [MySQL](https://www.mysql.com/)
* [SQLite](https://www.sqlite.org/index.html)

## Rust
### Backends
* [Rocket](https://rocket.rs/)
* [Actix-web](https://actix.rs/)
### Database Connector Crates
* [postgres](https://docs.rs/postgres/latest/postgres/)

## Python
### Backends
* [Flask](https://flask.palletsprojects.com/en/2.0.x/)
### Database Connectors
* [psycopg2](https://www.psycopg.org/)

## JS/TS
### Backends (Node/Deno)
* [express](https://expressjs.com/)
* [fastify](https://www.fastify.io/)
### Frontends
* [Angular](https://angular.io/)
* [React](https://reactjs.org/)
* [Vue](https://vuejs.org/)
### Database Connectors
* [pg-promise](https://github.com/vitaly-t/pg-promise)
* [node-postgres](https://node-postgres.com/)
