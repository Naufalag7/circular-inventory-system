# Circular Inventory System

## 1. Project Overview

Circular Inventory System is a C++ project inspired by the inventory management mechanics found in GTA-style games.

The project aims to develop an inventory management system that allows users to organize, store, search, update, and manage various items based on their respective categories.

The system is developed using the **Circular Multi Linked List (CMLL)** data structure, implementing a Parent-Child relationship between categories and items.

## 2. Project Objectives

The main objectives of this project are:

- Implement Circular Multi Linked List in C++.
- Organize inventory items into different categories.
- Manage item information and quantities.
- Implement CRUD (Create, Read, Update, Delete) operations.
- Develop a structured backend that can later be integrated with a frontend interface.

## 3. Data Structure Design

This project uses a Parent-Child structure consisting of three main components:

### 3.1 Inventory (Main Container)

The Inventory struct acts as the main container that manages the entire inventory system.

Attributes:
- `firstCategory` – Pointer to the first category.
- `totalCategories` – Total number of categories.
- `totalItems` – Total number of items across all categories.

### 3.2 Category (Parent Node)

The Category struct represents the parent node that stores and organizes different item categories.

Attributes:
- `categoryID` – Unique category identifier.
- `categoryName` – Category name.
- `firstItem` – Pointer to the first item in the category.
- `next` – Pointer to the next category.
- `prev` – Pointer to the previous category.

### 3.3 Item (Child Node)

The Item struct represents the child node that stores individual inventory items.

Attributes:
- `itemID` – Unique item identifier.
- `itemName` – Item name.
- `description` – Item description.
- `quantity` – Number of items available.
- `next` – Pointer to the next item.
- `prev` – Pointer to the previous item.

## 4. Data Structure Illustration

The relationship between the main container, parent nodes, and child nodes is illustrated below:

```text
                  INVENTORY
                      |
                      v
                firstCategory
                      |
                      v
        +-------------+-------------+
        |             |             |
        v             v             v
    [Weapons] <-> [Consumables] <-> [Materials]
        |             |             |
        v             v             v
     [Pistol]      [Medkit]        [Iron]
        |             |             |
        v             v             v
     [Rifle]       [Bandage]       [Wood]
        |             |             |
        +-------------+             |
        ^                           |
        +---------------------------+
```

Each category acts as a parent node that manages its own circular doubly linked list of items.

Both parent and child lists support forward and backward traversal, with the last node connected back to the first node.

## 5. Initial Function Design

The system is planned to implement the following operations:

### 5.1 Initialization
- `createInventory()` – Initialize an empty inventory.
- `isEmpty()` – Check whether the inventory is empty.

### 5.2 Category Management
- `addCategory()` – Add a new category.
- `findCategory()` – Search for a category by ID.
- `updateCategory()` – Update an existing category name.
- `deleteCategory()` – Remove a category and its associated items.

### 5.3 Item Management
- `addItem()` – Add an item to a specific category.
- `findItem()` – Search for an item within a category.
- `updateItem()` – Update item information.
- `updateItemQuantity()` – Update item quantity.
- `deleteItem()` – Remove an item from a category.

### 5.4 Display Operations
- `displayInventory()` – Display the entire inventory.
- `displayCategories()` – Display all available categories.
- `displayCategoryItems()` – Display items within a selected category.

### 5.5 Additional Operations
- `countItems()` – Count items within a specific category.
- `destroyInventory()` – Release allocated memory and clear the inventory.

## 6. Development Procedure

The project development will follow these stages:

**Stage 1 – Header File Design**
- Define the Item, Category, and Inventory structs.
- Declare all required functions.
- Establish the Parent-Child relationship.

**Stage 2 – Initialization**
- Initialize the inventory container.
- Set initial pointers and counters.

**Stage 3 – Parent List Implementation**
- Implement category insertion.
- Implement category searching.
- Implement category updating.
- Implement category deletion.

**Stage 4 – Child List Implementation**
- Implement item insertion.
- Implement item searching.
- Implement item updating.
- Implement item deletion.

**Stage 5 – Display and Testing**
- Display all categories and items.
- Test circular traversal.
- Test CRUD operations.
- Validate pointer connections and inventory counters.

**Stage 6 – Frontend Integration**
- Prepare the inventory system for integration with a frontend interface.

## 7. Initial Project Structure

```text
circular-inventory-system/
│
├── include/
│   └── inventory.h
│
├── src/
│   ├── inventory.cpp
│   └── main.cpp
│
├── README.md
│
└── .gitignore
```

Directory descriptions:

- `include/` – Contains header files and function declarations.
- `src/` – Contains function implementations and the main program.
- `README.md` – Project documentation.
- `.gitignore` – Specifies files excluded from Git tracking.

## 8. Technologies

- **Programming Language:** C++
- **Compiler:** GCC / G++
- **Code Editor:** Visual Studio Code
- **Version Control:** Git
- **Repository Hosting:** GitHub

## 9. Development Status

**Current Status: Initial Design and Structure**

The project is currently in its initial development stage, focusing on defining the data structures, establishing function declarations, and preparing the project architecture before implementing the main operations.