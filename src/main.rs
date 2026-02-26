use std::sync::{Arc, Mutex};

use actix_cors::Cors;
use actix_web::{web::Data, App, HttpServer};

use crate::{
    orderbook::Orderbook,
    routes::{create_order, delete_order, get_depth},
};

pub mod routes;
pub mod inputs;
pub mod outputs;
pub mod orderbook;

#[actix_web::main]
async fn main() -> Result<(), std::io::Error> {
    // Shared in-memory orderbook state for all handlers
    let orderbook = Data::new(Arc::new(Mutex::new(Orderbook::new())));

    HttpServer::new(move || {
        let cors = Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header();

        App::new()
            .wrap(cors)
            .app_data(orderbook.clone())
            .service(create_order)
            .service(delete_order)
            .service(get_depth)
    })
    .bind("127.0.0.1:8080")?
    .run()
    .await
}
