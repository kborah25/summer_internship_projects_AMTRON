<?php
require_once 'db.php';
session_start();

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $customer_name = trim($data['name'] ?? '');
    $customer_address = trim($data['address'] ?? '');
    $cart = $data['cart'] ?? [];
    $user_id = $_SESSION['user_id'] ?? null;

    if (empty($customer_name) || empty($customer_address) || empty($cart)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid checkout data or empty cart."]);
        exit;
    }

    $grand_total = 0;
    foreach ($cart as $item) {
        $grand_total += $item['price'] * $item['quantity'];
    }

    $stmt = $conn->prepare("INSERT INTO orders (user_id, customer_name, customer_address, grand_total) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("issd", $user_id, $customer_name, $customer_address, $grand_total);
    
    if ($stmt->execute()) {
        $order_id = $stmt->insert_id;
        $stmt->close();

        $item_stmt = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
        foreach ($cart as $item) {
            $item_stmt->bind_param("iiid", $order_id, $item['id'], $item['quantity'], $item['price']);
            $item_stmt->execute();
        }
        $item_stmt->close();

        echo json_encode(["status" => "success", "message" => "Thank you for your purchase! Your order has been placed."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to process order."]);
    }
}
?>
