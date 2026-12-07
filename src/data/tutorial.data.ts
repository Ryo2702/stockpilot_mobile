import {
  Archive,
  ChartNoAxesCombined,
  DatabaseBackup,
  FileSpreadsheet,
  History,
  House,
  type LucideIcon,
  Package,
  ReceiptText,
  ScanLine,
  Settings,
  ShieldCheck,
  Sparkles,
  Store,
} from "lucide-react-native";

export type TutorialStep = {
  id: string;
  icon: LucideIcon;
  /** Where to find it in the app, e.g. "Bottom bar → POS". */
  location: string;
  title: string;
  summary: string;
  /** How the feature works, in the order you use it. */
  howItWorks: string[];
  tips?: string[];
};

export const tutorialSteps: TutorialStep[] = [
  {
    id: "welcome",
    icon: Sparkles,
    location: "Welcome",
    title: "Welcome to StockPilot",
    summary:
      "StockPilot keeps track of what you have, what you sell, and what you need to restock — for every store you run.",
    howItWorks: [
      "Everything is saved on this device. Nothing is uploaded unless you export, share, or back it up yourself.",
      "The app is built around stores. Each store has its own catalog, stock quantities, sales, and history.",
      "Use the bottom bar to move between Dashboard, Inventory, POS, Catalog, and Insights. The ⋮ menu opens More (Settings, Backup, Import, Export, and this tutorial).",
      "This tutorial explains every part of the app. Tap Next to continue, Back to go back, or Skip to close it at any time.",
    ],
    tips: ["You can open this tutorial again from More → How to Use StockPilot."],
  },
  {
    id: "stores",
    icon: Store,
    location: "Store name at the top of most screens",
    title: "Stores and switching",
    summary: "A store is one shop, branch, or warehouse. Stores never share items or stock.",
    howItWorks: [
      "Tap the store name near the top of Dashboard, Inventory, POS, Catalog, or Insights to open the store selector.",
      "Choose a store to switch to it. Every screen then shows only that store's items, stock, and sales.",
      "Choose Add store to create another one (up to 6 active stores). Enter its name, store type, and currency; the address is optional.",
      "For the store type, pick the closest match or choose Add your own to type a name and pick any store picture.",
      "Edit or delete a store from More → Settings. Deleting a store permanently removes its inventory, so make a backup first.",
    ],
    tips: ["Always check the store name before adding items or changing stock."],
  },
  {
    id: "dashboard",
    icon: House,
    location: "Bottom bar → Dashboard",
    title: "Dashboard",
    summary: "Your daily overview of the selected store.",
    howItWorks: [
      "The stock health card counts your items as Healthy, Low Stock, or Critical, and shows a short message about what to do next.",
      "Critical means the quantity is zero. Low Stock means the quantity is at or below the item's reorder level. Healthy means it is above the reorder level.",
      "Quick actions take you straight to common tasks: Scan Item, Add Item, Stock In, and Stock Out.",
      "Recent activity lists the latest stock changes so you can spot mistakes quickly.",
    ],
  },
  {
    id: "catalog",
    icon: Package,
    location: "Bottom bar → Catalog",
    title: "Catalog: add and manage items",
    summary: "The catalog is the list of items you sell, use, or keep in the selected store.",
    howItWorks: [
      "Tap Add Item. Enter the Product Name, choose a Category, and enter the Initial Quantity you have now.",
      "Optionally add a Barcode, SKU (your own short code), Unit, Cost Price, Selling Price, Reorder Level, Critical Level, and Notes.",
      "The Selling Price is what POS charges. The Cost Price is used to estimate profit and stock value in Insights.",
      "The Reorder Level decides when an item turns Low Stock. If you leave it empty, the default from Settings → Stock Preferences is used.",
      "Tap Save Item. The initial quantity is recorded as the item's first stock movement.",
      "Tap an item to see its details, Edit Item to change its information, or Archive Item to hide it. Archived items keep their history and can be restored from Archived Items.",
      "Use search (name, SKU, or barcode), filters (status, category), and sort to find items quickly.",
    ],
    tips: [
      "Change quantities in Inventory, not in the item form, so every change is recorded.",
      "Search Archived Items before adding an item that might already exist.",
    ],
  },
  {
    id: "scan",
    icon: ScanLine,
    location: "Dashboard → Scan Item, or the Scan button in Catalog, Inventory, and POS",
    title: "Scanning barcodes and QR codes",
    summary: "Use the camera to find or add items without typing.",
    howItWorks: [
      "Allow camera access the first time you scan.",
      "Hold the code inside the frame. StockPilot reads it automatically.",
      "If one active item has that code, its details open.",
      "If no item matches, a new item form opens with the barcode already filled in.",
      "In POS, scanning finds the product so you can add it to the sale.",
    ],
  },
  {
    id: "inventory",
    icon: Archive,
    location: "Bottom bar → Inventory",
    title: "Inventory: change stock",
    summary: "Inventory shows how many of each item you have and records every change.",
    howItWorks: [
      "Select an item, then tap Adjust Stock.",
      "Choose Stock In for items that arrived (deliveries, returns).",
      "Choose Stock Out for items that left (damage, expiry, internal use). Sales made in POS are taken out automatically.",
      "Choose Set Current Stock after a physical count to correct the quantity to what you actually have.",
      "Enter the quantity, pick a Reason, and add a Reference (like a delivery number) or Notes if useful.",
      "Check the preview of the quantity before and after, then confirm.",
      "StockPilot never lets stock go below zero. A Stock Out larger than what you have is rejected.",
    ],
    tips: ["If a past change was wrong, make a new correcting adjustment instead of trying to edit the old one."],
  },
  {
    id: "history",
    icon: History,
    location: "Inventory → ⋮ Inventory actions → Stock Movement History",
    title: "Stock movement history",
    summary: "A full, permanent record of every stock change in the store.",
    howItWorks: [
      "Open the Inventory actions menu (⋮) and choose Stock Movement History.",
      "Search by item and filter by Stock In, Stock Out, Adjustments, or a time period.",
      "Tap a movement to see the Quantity Before, Quantity After, Reason, Reference, and Notes.",
      "Each item's details also show its own stock history.",
    ],
  },
  {
    id: "pos",
    icon: ReceiptText,
    location: "Bottom bar → POS",
    title: "POS: selling items",
    summary: "Ring up sales, update stock automatically, and give receipts.",
    howItWorks: [
      "Search by product name, SKU, or barcode, tap the scan icon, or filter by category chips.",
      "Tap Add on a product, enter the quantity, and tap Add to sale. You can't add more than is in stock, and items need a Selling Price.",
      "The cart shows each line and the total. Change quantities or remove lines before checking out.",
      "Tap Checkout and confirm. The sale is saved and the sold quantities are taken out of stock automatically.",
      "The receipt shows the store, receipt number, items, and total. Tap Save / Share PDF to keep or send it, or New Sale to start the next one.",
      "Tap the history icon at the top to see past sales and their receipts.",
    ],
  },
  {
    id: "insights",
    icon: ChartNoAxesCombined,
    location: "Bottom bar → Insights",
    title: "Insights and reports",
    summary: "Understand how your stock and sales are doing over a period you choose.",
    howItWorks: [
      "Choose a period (or a custom start and end date). All numbers follow that period.",
      "Overview shows stock health, sales revenue, items sold, inventory value, potential gross profit, items to review, and category activity.",
      "Trends shows Stock Movement, Stock Health, and Product Activity over time.",
      "Reports lets you Generate Report to save a summary on this device, or export the selected period as an Excel file to save or share.",
      "Restock suggestions are estimates based on the Stock Out you recorded — use them as a reminder to check real stock and suppliers.",
    ],
  },
  {
    id: "import-export",
    icon: FileSpreadsheet,
    location: "More → Import Inventory / Export Inventory",
    title: "Import and export inventory",
    summary: "Move many items in or out at once using a file.",
    howItWorks: [
      "Export Inventory saves the selected store's items and quantities as a file. It is also the easiest template for importing.",
      "Import Inventory accepts Excel (.xlsx, .xls), CSV, Word (.docx), and text (.txt) files. At least an item name and a quantity are needed.",
      "After choosing a file, review every row. Fix or remove rows that look wrong before continuing.",
      "Existing items are matched by SKU, barcode, or name. Matched items get the imported quantity; new items are added to the Catalog.",
      "Tap Confirm Import only when the destination store and quantities are correct. Every quantity change is recorded in history.",
    ],
    tips: ["Create a backup before a large import."],
  },
  {
    id: "backup",
    icon: DatabaseBackup,
    location: "More → Backup & Restore",
    title: "Backup and restore",
    summary: "Your data lives only on this device, so backups are how you keep it safe.",
    howItWorks: [
      "Tap Create Backup, then Save to Device or Share File. Keep the .spbackup file somewhere safe, like cloud storage or another device.",
      "To restore, tap Choose Backup File and check its date and its store, product, and movement counts.",
      "Tap Restore Backup only if it is the right file. Restoring may replace your current data.",
    ],
    tips: [
      "Back up before changing phones, deleting the app, restoring, or importing a large file.",
      "Make a fresh backup before restoring an older one.",
    ],
  },
  {
    id: "security",
    icon: ShieldCheck,
    location: "More → Settings → Security",
    title: "PIN, fingerprint, and recovery",
    summary: "Keep your store data private on a shared or lost device.",
    howItWorks: [
      "Your 4–6 digit PIN is asked when you reopen StockPilot or after choosing Exit. StockPilot cannot show your PIN back to you.",
      "Turn on Fingerprint Unlock to open the app with your fingerprint instead of typing the PIN.",
      "On the unlock screen, \"Remember PIN on this device\" saves you from retyping it. Leave it off if others use the phone.",
      "Set 2 or 3 Recovery Questions. If you forget your PIN, choose Forgot PIN, answer them, and create a new PIN.",
      "Change your PIN or recovery questions anytime; you will need your current PIN.",
    ],
  },
  {
    id: "settings",
    icon: Settings,
    location: "More → Settings",
    title: "Settings",
    summary: "Adjust StockPilot to fit how you work.",
    howItWorks: [
      "Your Name: the name StockPilot uses for you.",
      "Current Store and Edit Store: change the store's name, type, currency, and address, or delete it.",
      "Stock Preferences: the default reorder level and unit for new items. Existing items are not changed.",
      "Appearance: choose Light, Dark, or System (follows your phone). The sun/moon button in the header switches quickly too.",
      "Storage Usage, FAQ, Rules, Terms & Conditions, Privacy Policy, and About StockPilot are also here.",
      "Exit (in More) returns to the start screen; your PIN is needed to come back in.",
    ],
  },
  {
    id: "done",
    icon: Sparkles,
    location: "You're ready",
    title: "A simple daily routine",
    summary: "Follow these habits and your numbers will always be right.",
    howItWorks: [
      "Start on the Dashboard and check Low Stock and Critical items.",
      "Record deliveries with Stock In as soon as they arrive.",
      "Sell through POS so stock goes down automatically, and record other losses with Stock Out.",
      "Count your shelves now and then and use Set Current Stock to fix differences.",
      "Review Insights weekly and create a backup regularly.",
    ],
    tips: ["Open this tutorial anytime from More → How to Use StockPilot."],
  },
];
