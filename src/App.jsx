import { useMemo, useState, useEffect } from 'react'

function SortableEmployeeTable() {
  const employeeData = [
    { name: 'Aarav Sharma', department: 'Engineering', salary: 90000 },
    { name: 'Priya Patel', department: 'Marketing', salary: 75000 },
    { name: 'Rohan Mehta', department: 'Engineering', salary: 110000 },
    { name: 'Sneha Reddy', department: 'HR', salary: 65000 },
    { name: 'Vikram Singh', department: 'Marketing', salary: 82000 },
    { name: 'Anjali Gupta', department: 'Engineering', salary: 95000 },
    { name: 'Karan Malhotra', department: 'HR', salary: 70000 },
  ]

  const [employees] = useState(employeeData)
  const [sortConfig, setSortConfig] = useState({ key: 'salary', direction: 'ascending' })

  const sortedEmployees = useMemo(() => {
    const sorted = [...employees]
    if (sortConfig.key !== null) {
      sorted.sort((a, b) => {
        const key = sortConfig.key
        let comparison = 0
        if (key === 'salary') {
          comparison = a.salary - b.salary
        } else {
          comparison = a[key].localeCompare(b[key])
        }
        return sortConfig.direction === 'ascending' ? comparison : -comparison
      })
    }
    return sorted
  }, [employees, sortConfig])

  const requestSort = (key) => {
    let direction = 'ascending'
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const indicator = (key) => {
    if (sortConfig.key !== key) return ''
    return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼'
  }

  return (
    <>
      <style>
        {`
        .emp-wrapper { max-width: 900px; margin: 0 auto; }
        .emp-table { width: 100%; border-collapse: collapse; background: #fff; }
        .emp-table th, .emp-table td { border: 1px solid #dcdcdc; padding: 12px 14px; text-align: left; }
        .emp-table thead th { background: #f5f7fb; cursor: pointer; user-select: none; }
        .emp-table tbody tr:nth-child(even) { background: #fafafa; }
        .emp-table tbody tr:hover { background: #eef4ff; }
        .emp-title { font-size: 1.75rem; margin-bottom: 1rem; text-align: left; }
        @media (prefers-color-scheme: dark) {
          .emp-table { background: #1e1e1e; }
          .emp-table th, .emp-table td { border-color: #333; color: #e6e6e6; }
          .emp-table thead th { background: #111827; }
          .emp-table tbody tr:nth-child(even) { background: #0f172a; }
          .emp-table tbody tr:hover { background: #0b1222; }
          .emp-title { color: #e6e6e6; }
        }
        `}
      </style>
      <div className="emp-wrapper">
        <h2 className="emp-title">Employees (Sorted by Salary ↑)</h2>
        <table className="emp-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('name')}>Name{indicator('name')}</th>
              <th onClick={() => requestSort('department')}>Department{indicator('department')}</th>
              <th onClick={() => requestSort('salary')}>Salary{indicator('salary')}</th>
            </tr>
          </thead>
          <tbody>
            {sortedEmployees.map((emp) => (
              <tr key={emp.name}>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>${emp.salary.toLocaleString('en-US')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function App() {
  return (
    <>
      <SortableEmployeeTable />
    </>
  )
}

export default App
export { SortableEmployeeTable }
