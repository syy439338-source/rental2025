<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Customer Management System</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }

        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
        }

        .breadcrumb {
            font-size: 14px;
            opacity: 0.9;
        }

        .breadcrumb a {
            color: white;
            text-decoration: none;
        }

        .content {
            padding: 30px;
        }

        .toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
        }

        .btn-add {
            background: #10b981;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 15px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s;
        }

        .btn-add:hover {
            background: #059669;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
        }

        .table-container {
            overflow-x: auto;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        thead {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        th {
            padding: 15px;
            text-align: left;
            font-weight: 600;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        tbody tr {
            border-bottom: 1px solid #e5e7eb;
            transition: background 0.2s;
        }

        tbody tr:hover {
            background: #f9fafb;
        }

        td {
            padding: 15px;
            font-size: 14px;
            color: #374151;
        }

        .status {
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
            display: inline-block;
        }

        .status.active {
            background: #d1fae5;
            color: #065f46;
        }

        .status.inactive {
            background: #fee2e2;
            color: #991b1b;
        }

        .actions {
            display: flex;
            gap: 8px;
        }

        .btn-icon {
            width: 32px;
            height: 32px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }

        .btn-edit {
            background: #dbeafe;
            color: #1e40af;
        }

        .btn-edit:hover {
            background: #3b82f6;
            color: white;
        }

        .btn-delete {
            background: #fee2e2;
            color: #991b1b;
        }

        .btn-delete:hover {
            background: #ef4444;
            color: white;
        }

        .pagination {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 20px;
            padding: 15px 0;
        }

        .pagination select {
            padding: 8px 12px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            font-size: 14px;
        }

        .pagination-info {
            color: #6b7280;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="breadcrumb">
                <a href="#">Home</a> | <a href="#">About</a> | <span>Customer</span>
            </div>
            <h1>Customer Management</h1>
        </div>

        <div class="content">
            <div class="toolbar">
                <div></div>
                <button class="btn-add" onclick="openAddModal()">
                    <span>+</span> ADD CUSTOMER
                </button>
            </div>

            <div class="table-container">
                <table id="customerTable">
                    <thead>
                        <tr>
                            <th>Customer ID</th>
                            <th>Customer Name</th>
                            <th>DOB</th>
                            <th>Address</th>
                            <th>Gender</th>
                            <th>Status</th>
                            <th>Country</th>
                            <th>Contact</th>
                            <th>Email</th>
                            <th>Languages</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="customerTableBody">
                        <tr>
                            <td>C001</td>
                            <td>Vannith</td>
                            <td>January 1, 1990</td>
                            <td>123 Main St</td>
                            <td>Female</td>
                            <td><span class="status active">Active</span></td>
                            <td>USA</td>
                            <td>123-456-7890</td>
                            <td>vannith@gmail.com</td>
                            <td>English</td>
                            <td>
                                <div class="actions">
                                    <button class="btn-icon btn-edit" onclick="openEditModal('C001')">✏️</button>
                                    <button class="btn-icon btn-delete" onclick="deleteCustomer('C001')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>C002</td>
                            <td>Nai</td>
                            <td>February 2, 1992</td>
                            <td>456 Elm St</td>
                            <td>Female</td>
                            <td><span class="status active">Active</span></td>
                            <td>Canada</td>
                            <td>987-654-3210</td>
                            <td>nai@gmail.com</td>
                            <td>French</td>
                            <td>
                                <div class="actions">
                                    <button class="btn-icon btn-edit" onclick="openEditModal('C002')">✏️</button>
                                    <button class="btn-icon btn-delete" onclick="deleteCustomer('C002')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>C003</td>
                            <td>Chheang</td>
                            <td>March 3, 1988</td>
                            <td>789 Oak St</td>
                            <td>Male</td>
                            <td><span class="status inactive">Inactive</span></td>
                            <td>UK</td>
                            <td>555-555-5555</td>
                            <td>chheang@gmail.com</td>
                            <td>English</td>
                            <td>
                                <div class="actions">
                                    <button class="btn-icon btn-edit" onclick="openEditModal('C003')">✏️</button>
                                    <button class="btn-icon btn-delete" onclick="deleteCustomer('C003')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="pagination">
                <div>
                    <label>Items per page: </label>
                    <select>
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                    </select>
                </div>
                <div class="pagination-info">
                    Showing 3 of 3
                </div>
            </div>
        </div>
    </div>

    <script>
        function openAddModal() {
            alert('Add modal will be implemented in next step!');
        }

        function openEditModal(id) {
            alert('Edit modal for ' + id + ' will be implemented in next step!');
        }

        function deleteCustomer(id) {
            if (confirm('Are you sure you want to delete customer ' + id + '?')) {
                alert('Delete functionality will be implemented!');
            }
        }
    </script>
</body>
</html>