import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [status, setStatus] = useState("");

    const calculateBMI = () => {
        // Validation
        if (!height || !weight || height <= 0 || weight <= 0) {
            alert("Please enter valid positive values for height and weight!");
            return;
        }

        // BMI Calculation
        const heightInMeters = height / 100;
        const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
        setBmi(bmiValue);

        // Determine Status
        let bmiStatus = "";
        if (bmiValue < 18.5) {
            bmiStatus = "Underweight";
        } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
            bmiStatus = "Normal weight";
        } else if (bmiValue >= 25 && bmiValue <= 29.9) {
            bmiStatus = "Overweight";
        } else {
            bmiStatus = "Obese";
        }

        setStatus(bmiStatus);
    };

    // Conditional color for BMI status
    const getStatusColor = () => {
        switch (status) {
            case "Underweight":
                return "text-info";
            case "Normal weight":
                return "text-success";
            case "Overweight":
                return "text-warning";
            case "Obese":
                return "text-danger";
            default:
                return "";
        }
    };

    return (
        <div className="container text-center mt-5 p-4 border rounded shadow-lg" style={{ maxWidth: "400px" }}>
            <h2 className="mb-4 text-primary fw-bold">BMI Calculator</h2>

            <div className="mb-3">
                <input
                    type="number"
                    className="form-control"
                    placeholder="Enter height (cm)"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <input
                    type="number"
                    className="form-control"
                    placeholder="Enter weight (kg)"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                />
            </div>

            <button className="btn btn-primary w-100" onClick={calculateBMI}>
                Calculate BMI
            </button>

            {bmi && (
                <div className="mt-4">
                    <h5>Your BMI: <span className="fw-bold">{bmi}</span></h5>
                    <h6 className={getStatusColor()}>{status}</h6>
                </div>
            )}
        </div>
    );
};

export default App;
