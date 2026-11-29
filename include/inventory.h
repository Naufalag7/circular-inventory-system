
#ifndef INVENTORY_H
#define INVENTORY_H

#include <iostream>
#include <string>

using namespace std;

struct Item {
    int itemID;
    string itemName;
    string description;
    int quantity;

    Item* next;
    Item* prev;
};

struct Category {
    int categoryID;
    string categoryName;

    Item* firstItem;

    Category* next;
    Category* prev;
};

struct Inventory {
    Category* firstCategory;
    int totalCategories;
    int totalItems;
};

void createInventory(Inventory& inventory);
bool isEmpty(const Inventory& inventory);

void addCategory(Inventory& inventory, int categoryID, string categoryName);
Category* findCategory(Inventory& inventory, int categoryID);
void updateCategory(Inventory& inventory, int categoryID, string newName);
void deleteCategory(Inventory& inventory, int categoryID);

void addItem(Inventory& inventory, int categoryID, int itemID,
             string itemName, string description, int quantity);
Item* findItem(Inventory& inventory, int categoryID, int itemID);
void updateItem(Inventory& inventory, int categoryID, int itemID,
                string newName, string newDescription);
void updateItemQuantity(Inventory& inventory, int categoryID,
                        int itemID, int newQuantity);
void deleteItem(Inventory& inventory, int categoryID, int itemID);

void displayInventory(const Inventory& inventory);
void displayCategories(const Inventory& inventory);
void displayCategoryItems(const Inventory& inventory, int categoryID);

int countItems(const Inventory& inventory, int categoryID);

void destroyInventory(Inventory& inventory);

#endif
