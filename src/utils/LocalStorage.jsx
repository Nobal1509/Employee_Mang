
const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "e@e.com",
    "password": "123",

    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },

    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Sales Report",
        "taskDescription": "Create weekly sales report for the marketing team.",
        "taskDate": "2025-02-10",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Client Follow-up",
        "taskDescription": "Call pending clients and update status.",
        "taskDate": "2025-02-09",
        "category": "Communication"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Data Cleanup",
        "taskDescription": "Remove duplicate entries from the CRM system.",
        "taskDate": "2025-02-08",
        "category": "Maintenance"
      }
    ]
  },

  {
    "id": 2,
    "firstName": "Vivaan",
    "email": "employee2@example.com",
    "password": "123",

    "taskCounts": {
      "active": 1,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },

    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Inventory Check",
        "taskDescription": "Verify stock levels and update spreadsheet.",
        "taskDate": "2025-02-10",
        "category": "Inventory"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Packing Orders",
        "taskDescription": "Pack all online orders received today.",
        "taskDate": "2025-02-08",
        "category": "Operations"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Warehouse Cleaning",
        "taskDescription": "Clean the work area and maintain safety.",
        "taskDate": "2025-02-07",
        "category": "Maintenance"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Order Labelling",
        "taskDescription": "Label all customer orders correctly.",
        "taskDate": "2025-02-09",
        "category": "Operations"
      }
    ]
  },

  {
    "id": 3,
    "firstName": "Reyansh",
    "email": "employee3@example.com",
    "password": "123",

    "taskCounts": {
      "active": 1,
      "newTask": 2,
      "completed": 2,
      "failed": 1
    },

    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Code Review",
        "taskDescription": "Review frontend code and suggest improvements.",
        "taskDate": "2025-02-10",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Bug Fixing",
        "taskDescription": "Fix UI bugs in dashboard layout.",
        "taskDate": "2025-02-09",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "API Integration",
        "taskDescription": "Integrate new authentication API.",
        "taskDate": "2025-02-08",
        "category": "Backend"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Team Meeting",
        "taskDescription": "Discuss new sprint planning.",
        "taskDate": "2025-02-07",
        "category": "Meetings"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write Documentation",
        "taskDescription": "Update API documentation for developers.",
        "taskDate": "2025-02-06",
        "category": "Documentation"
      }
    ]
  },

  {
    "id": 4,
    "firstName": "Ishaan",
    "email": "employee4@example.com",
    "password": "123",

    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },

    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Social Media Post",
        "taskDescription": "Create and schedule weekly Instagram posts.",
        "taskDate": "2025-02-10",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Ad Campaign Setup",
        "taskDescription": "Launch Google Ads for new product.",
        "taskDate": "2025-02-09",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Content Writing",
        "taskDescription": "Write blog about product features.",
        "taskDate": "2025-02-08",
        "category": "Content"
      }
    ]
  },

  {
    "id": 5,
    "firstName": "Krishna",
    "email": "employee5@example.com",
    "password": "123",

    "taskCounts": {
      "active": 1,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },

    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Customer Support",
        "taskDescription": "Reply to all customer emails.",
        "taskDate": "2025-02-10",
        "category": "Support"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Ticket Update",
        "taskDescription": "Close resolved tickets in the system.",
        "taskDate": "2025-02-08",
        "category": "Support"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Quality Check",
        "taskDescription": "Check chat quality of support trainees.",
        "taskDate": "2025-02-06",
        "category": "Quality"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Training Session",
        "taskDescription": "Attend customer handling training.",
        "taskDate": "2025-02-05",
        "category": "Training"
      }
    ]
  }
];


const admin = [
    {
        "id": 1,
        "email": "admin@example.com",
        "password": "123"
    }
]
export const setLocalStorage = ()=>{
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    removeEventListener
    return {employees,admin}
}


