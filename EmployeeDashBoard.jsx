import { useState, useEffect } from "react";
import { GetAllEmployees } from "../Services/EmployeeService";

function EmployeeDashBoard() {
  const [Employees, SetEmployees] = useState([]);
  const loadEmployees = async () => {
    try {
      const response = await GetAllEmployees();
      SetEmployees(response.data);
    } catch (error) {
      console.log(error);
      console.log(error?.response.message);
    }
  }
  useEffect(() => {
    loadEmployees();
  }, []);
  const GrossSalary = (Employee) => {
    return Employee.allowance + Employee.basicSalary + Employee.bonus
  }
  const NetSalary = (Employee) => {
    return GrossSalary(Employee) - Employee.deduction;
  }
  const TotalDeduction = Employees.reduce((total, Employee) => {
    return total + Employee.deduction;
  }, 0);
  const TotalBasicSalary = Employees.reduce((total, Employee) => {
    return total + Employee.basicSalary;
  }, 0);
  const TotalAllowance = Employees.reduce((total, Employee) => {
    return total + Employee.allowance;
  }, 0);
  const TotalBonus = Employees.reduce((total, Employee) => {
    return total + Employee.bonus;
  }, 0);
  const TotalGrossSalary = Employees.reduce((total, Employee) => {
    return total + GrossSalary(Employee);
  }, 0);
  const TotalNetSalary = Employees.reduce((total, Employee) => {
    return total + NetSalary(Employee);
  }, 0);
  const AvgNetSalary = () => {
    return TotalNetSalary / Employees.length;
  }
  return (
    <div className="container-fluid px-3 px-lg-5 py-5 bg-light min-vh-100">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-2">
            <i className="bi bi-people-fill text-primary me-2"></i>
            Employee Payroll
          </h2>

          <p className="text-secondary mb-0">
            Manage employee details and salary overview
          </p>
        </div>

        <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
          <i className="bi bi-check-circle-fill me-2"></i>
          Payroll Dashboard
        </span>
      </div>

      {/* Refresh Button */}
      <div>
        <button
          type="button"
          className="btn btn-primary mb-3"
          onClick={loadEmployees}
        >
          <i className="bi bi-arrow-clockwise me-2"></i>
          Refresh Data
        </button>
      </div>

      {/* Employee Count */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4 d-flex align-items-center gap-3">
          <div className="bg-primary-subtle text-primary rounded-3 p-3">
            <i className="bi bi-person-badge fs-3"></i>
          </div>

          <div>
            <p className="text-secondary mb-1">Total Employees</p>
            <h3 className="fw-bold mb-0">{Employees.length}</h3>
          </div>
        </div>
      </div>

      {/* Salary Summary */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Total Basic Salary</span>
                <i className="bi bi-wallet2 fs-4 text-primary"></i>
              </div>

              <h3 className="fw-bold text-dark mb-0">
                ₹{Number(TotalBasicSalary)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Total Allowance</span>
                <i className="bi bi-plus-circle fs-4 text-success"></i>
              </div>

              <h3 className="fw-bold text-success mb-0">
                ₹{Number(TotalAllowance)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Total Gross Salary</span>
                <i className="bi bi-cash-stack fs-4 text-success"></i>
              </div>

              <h3 className="fw-bold text-success mb-0">
                ₹{Number(TotalGrossSalary)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Total Net Salary</span>
                <i className="bi bi-currency-rupee fs-4 text-success"></i>
              </div>

              <h3 className="fw-bold text-success mb-0">
                ₹{Number(TotalNetSalary)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Total Bonus</span>
                <i className="bi bi-gift fs-4 text-warning"></i>
              </div>

              <h3 className="fw-bold text-dark mb-0">
                ₹{Number(TotalBonus)}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">Average Net Salary</span>
                <i className="bi bi-graph-up-arrow fs-4 text-warning"></i>
              </div>

              <h3 className="fw-bold text-dark mb-0">
                ₹{Number(AvgNetSalary())}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-header bg-white border-0 p-4">
          <h5 className="fw-bold mb-1">Employee Salary Details</h5>

          <p className="text-secondary mb-0 small">
            Basic salary, allowances, deductions, bonus and gross salary
          </p>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-primary">
              <tr>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3">Department</th>
                <th className="py-3 text-end">Basic Salary</th>
                <th className="py-3 text-end">Allowance</th>
                <th className="py-3 text-end">Deduction</th>
                <th className="py-3 text-end">Bonus</th>
                <th className="py-3 text-end">Gross Salary</th>
                <th className="py-3 text-end pe-4">Net Salary</th>
              </tr>
            </thead>

            <tbody>
              {Employees.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-secondary">
                    <i className="bi bi-inbox fs-3 d-block mb-2"></i>
                    No employee records found.
                  </td>
                </tr>
              ) : (
                Employees.map((Employee) => (
                  <tr key={Employee._id}>
                    <td className="px-4">
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center fw-bold"
                          style={{
                            width: "42px",
                            height: "42px",
                            flexShrink: 0,
                          }}
                        >
                          {(Employee.name || "?").charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <div className="fw-semibold text-dark">
                            {Employee.name}
                          </div>


                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="badge bg-info-subtle text-info-emphasis rounded-pill px-3 py-2">
                        {Employee.department}
                      </span>
                    </td>

                    <td className="text-end fw-semibold text-dark">
                      ₹{Number(TotalBasicSalary).toLocaleString("en-IN")}
                    </td>

                    <td className="text-end text-success">
                      +₹{Number(Employee.allowance)}
                    </td>

                    <td className="text-end text-danger">
                      −₹{Number(Employee.deduction)}
                    </td>

                    <td className="text-end text-success">
                      +₹{Number(Employee.bonus)}
                    </td>

                    <td className="text-end fw-bold text-primary">
                      ₹{Number(GrossSalary(Employee))}
                    </td>

                    <td className="text-end fw-bold text-success pe-4">
                      ₹{Number(NetSalary(Employee))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="card-footer bg-white border-top p-3">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <span className="text-secondary small">
              Showing {Employees.length} employee records
            </span>

            <span className="text-danger small fw-semibold">
              Total Deductions: ₹{Number(TotalDeduction)}
            </span>

            <span className="text-secondary small">
              <i className="bi bi-shield-check text-success me-1"></i>
              Employee Payroll System
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashBoard
