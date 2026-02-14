use std::collections::HashMap;

use crate::{inputs::Side, outputs::{Depth, DeleteOrderResponse}};

pub struct Orderbook {
    pub bids: HashMap<u32, Vec<UserOrder>>,
    pub asks: HashMap<u32, Vec<UserOrder>>,
    pub order_id_index: u32
}

pub struct UserOrder {
    pub user_id: u32,
    pub qty: u32,
    pub order_id: u32
}

impl Orderbook {
    pub fn new() -> Self {
        Self {
            bids: HashMap::new(),
            asks: HashMap::new(),
            order_id_index: 0
        }
    }
}

impl Orderbook {
    pub fn create_order(&mut self, price: u32, quantity: u32, user_id: u32, side: Side) -> u32 {
        let order_id = self.order_id_index;
        self.order_id_index += 1;
        
        if side == Side::Buy {
            self.bids.entry(price).or_insert(Vec::new()).push(UserOrder {
                user_id,
                qty: quantity,
                order_id
            });
        } else {
            self.asks.entry(price).or_insert(Vec::new()).push(UserOrder {
                user_id,
                qty: quantity,
                order_id
            });
        }
        
        order_id
    }

    pub fn delete_order(&mut self, order_id: u32) -> Option<DeleteOrderResponse> {
        // Search in bids - collect price to remove separately to avoid borrow issues
        let mut price_to_remove: Option<u32> = None;
        let mut response: Option<DeleteOrderResponse> = None;
        
        for (price, orders) in self.bids.iter_mut() {
            if let Some(pos) = orders.iter().position(|o| o.order_id == order_id) {
                let order = orders.remove(pos);
                response = Some(DeleteOrderResponse {
                    filled_qty: order.qty,
                    average_price: *price
                });
                
                // Mark for removal if empty
                if orders.is_empty() {
                    price_to_remove = Some(*price);
                }
                break;
            }
        }
        
        // Clean up empty price level
        if let Some(price) = price_to_remove {
            self.bids.remove(&price);
        }
        
        // If found in bids, return
        if response.is_some() {
            return response;
        }
        
        // Search in asks
        price_to_remove = None;
        
        for (price, orders) in self.asks.iter_mut() {
            if let Some(pos) = orders.iter().position(|o| o.order_id == order_id) {
                let order = orders.remove(pos);
                response = Some(DeleteOrderResponse {
                    filled_qty: order.qty,
                    average_price: *price
                });
                
                // Mark for removal if empty
                if orders.is_empty() {
                    price_to_remove = Some(*price);
                }
                break;
            }
        }
        
        // Clean up empty price level
        if let Some(price) = price_to_remove {
            self.asks.remove(&price);
        }
        
        response
    }

    pub fn get_depth(&self) -> Depth {
        let mut bids: Vec<[u32; 2]> = Vec::new();
        let mut asks: Vec<[u32; 2]> = Vec::new();
        
        for (price, orders) in &self.bids {
            let total_qty: u32 = orders.iter().map(|order| order.qty).sum();
            bids.push([*price, total_qty]);
        }
        
        for (price, orders) in &self.asks {
            let total_qty: u32 = orders.iter().map(|order| order.qty).sum();
            asks.push([*price, total_qty]);
        }
        
        // Sort bids descending (highest price first)
        bids.sort_by(|a, b| b[0].cmp(&a[0]));
        
        // Sort asks ascending (lowest price first)
        asks.sort_by(|a, b| a[0].cmp(&b[0]));
        
        Depth {
            bids,
            asks,
            last_update_id: self.order_id_index.to_string()
        }
    }
}