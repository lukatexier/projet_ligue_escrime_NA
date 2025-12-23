const config = {
    host: process.env.MARIADB_HOST || "localhost", 
    port: process.env.MARIADB_PORT || 3306,
    user: process.env.MARIADB_USER || "root",
    password: process.env.MARIADB_PASSWORD || "root",
    database: process.env.MARIADB_DATABASE || "crnaMaria",
    JWTKey:process.env.JWTKey || "12345789"
  }

module.exports=config;