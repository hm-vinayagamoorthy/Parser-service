
# 

This microservice used for assign secret child to employee and invoked from Assessment service:  
- Assignment service

Run (after installing deps):

```bash
npm install
npm run start


```

Run tests:

```bash
npm run test:e2e
```

POST /assignments/generate
Description:
This endpoint generates Secret Santa assignments for a list of employees. It accepts employee data and optional previous year assignments to avoid repeating pairings. The endpoint asynchronously processes the input and returns the generated assignments.

Request Body:

json
Copy
Edit
{
  "employees": [
    {
      "Employee_Name": "John Doe",
      "Employee_EmailID": "john.doe@acme.com"
    }
  ],
  "previousAssignments": [
    {
      "Employee_Name": "Jane Smith",
      "Secret_Child_Name": "John Doe"
    }
  ]
}
employees (array, required) – List of employees participating in Secret Santa.

previousAssignments (array, optional) – Previous year’s assignments to avoid repetitions.

Response:

json
Copy
Edit
{
  "message": "Assignments created successfully",
  "csvContent": [
    {
      "Employee_Name": "John Doe",
      "Employee_EmailID": "john.doe@acme.com",
      "Secret_Child_Name": "Jane Smith",
      "Secret_Child_EmailID": "jane.smith@acme.com"
    }
  ],
  "downloadUrl": "/path/to/secret_santa_result.csv"
}
Key Features:

Asynchronous processing of assignments.

Respects previous year assignments to prevent duplicate pairings.

Returns both JSON data (csvContent) and a downloadable CSV (downloadUrl).

Error Handling:

Returns 400 Bad Request if employees array is missing or empty.

Returns 500 Internal Server Error if assignment generation fails.
The API returns a download link on success.
