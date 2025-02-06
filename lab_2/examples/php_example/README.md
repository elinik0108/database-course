# Sample PHP base for lab 2
This directory contains a sample setup for lab 2. 
You may use this as a base if you want to, you are free to modify it in
any way that you want.

## Usage
The files need to be served from a web-server with php. The code connects
to a postgres database running a modified version of the `northwind` database 
from lab 0 and 1. Your `public_html` directory on the institutions computers 
work for hosting these files. Alternatively, you can install PHP on your own 
computers.

### Instruction for use on the CS computer systems

1. If your `public_html` folder does not exist in your home directory, create it
and set the correct permissions
    * `mkdir ~/public_html`
    * `chmod 755 ~/public_html`
2. Copy the `.php` files to a directory served by a web server running PHP
    * `cp *.php ~/public_html`
3. Load the modified `northwind.sql` into your database (you may have to remove 
the old tables for this to work)
    * Connect to your `postgres` database using `psql`
    * `\i northwind.sql` - **Note** that you should use [this](northwind.sql) 
    version, **not** the one from lab 0 and 1
4. Update the `database.php` file with your database credentials.
5. Open the page in your browser, if you are using your `public_html` folder 
this is: 
    * Open browser
    * Navigate to `https://people.cs.umu.se/{YOUR CS USERNAME}`
