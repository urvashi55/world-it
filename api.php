<?php
include 'config/config.php';

// Get action parameter
$action = $_GET['action'] ?? '';

// Fetch all content
if ($action == 'fetch') {
    $result = $conn->query("SELECT * FROM content_management");
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
}

// Add new content
if ($action == 'add') {
    $page = $conn->real_escape_string($_POST['page']);
    $section = $conn->real_escape_string($_POST['section']);
    $content = $conn->real_escape_string($_POST['content']);

    $query = "INSERT INTO cms_content (page, section, content) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($query);
    $stmt->bind_param("sss", $page, $section, $content);
    
    echo ($stmt->execute()) ? "success" : "error";

    $stmt->close();
}

// Update content
if ($action == 'update') {
    $id = (int)$_POST['id'];  // Casting to int for security
    $content = $conn->real_escape_string($_POST['content']);

    $query = "UPDATE cms_content SET content=? WHERE id=?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param("si", $content, $id);

    echo ($stmt->execute()) ? "success" : "error";

    $stmt->close();
}

// Delete content
if ($action == 'delete') {
    $id = (int)$_POST['id']; // Casting to int for security

    $query = "DELETE FROM content_management WHERE id=?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param("i", $id);

    echo ($stmt->execute()) ? "success" : "error";

    $stmt->close();
}

// Close the connection
$conn->close();
?>
