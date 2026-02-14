use std::sync::{Arc, Mutex};

use actix_web::{delete, get, post, web::{Json, Data}, HttpResponse, Responder};

use crate::{inputs::{CreateOrderInput, DeleteOrder}, orderbook::Orderbook, outputs::CreateOrderResponse};

#[post("/order")]
pub async fn create_order(body: Json<CreateOrderInput>, orderbook: Data<Arc<Mutex<Orderbook>>>) -> impl Responder {
    let price = body.0.price;
    let quantity = body.0.quantity;
    let user_id = body.0.user_id;
    let side = body.0.side;
    
    // maintain orderbook logic
    let mut orderbook = orderbook.lock().unwrap();
    let new_order_id = orderbook.create_order(price, quantity, user_id, side);

    HttpResponse::Ok().json(CreateOrderResponse {
        order_id: new_order_id.to_string()
    })
}

#[delete("/order")]
pub async fn delete_order(Json(body): Json<DeleteOrder>, orderbook: Data<Arc<Mutex<Orderbook>>>) -> impl Responder {
    let order_id = body.order_id.parse::<u32>();
    
    match order_id {
        Ok(id) => {
            let mut orderbook = orderbook.lock().unwrap();
            match orderbook.delete_order(id) {
                Some(response) => HttpResponse::Ok().json(response),
                None => HttpResponse::NotFound().json(serde_json::json!({
                    "error": "Order not found"
                }))
            }
        },
        Err(_) => HttpResponse::BadRequest().json(serde_json::json!({
            "error": "Invalid order_id format"
        }))
    }
}

#[get("/depth")]
pub async fn get_depth(orderbook: Data<Arc<Mutex<Orderbook>>>) -> impl Responder {
    let orderbook = orderbook.lock().unwrap();
    let depth = orderbook.get_depth();
    HttpResponse::Ok().json(depth)
}