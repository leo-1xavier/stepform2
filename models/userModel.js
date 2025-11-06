const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // Step 1: Personal Information
    firstName: String,
    lastName: String,
    date: Date,
    email: { type: String, unique: true },
    phone: String,
    age: Number,
    address1: String,
    address2: String,
    city: String,
    state: String,
    zip: String,
    country: String,

    // Step 2: Employer Information
    employerName: String,
    employerAddress1: String,
    employerAddress2: String,
    employerCity: String,
    employerState: String,
    employerZip: String,
    employerPhone: String,
    jobTitle: String,
    hireDate: Date,
    jobType: String,

    // Step 3: Payroll Information
    incomeType: String,
    payCycle: String,
    salaryReceiveMethod: String,
    lastPayDate: Date,
    secondPayDate: Date,
    nextPayDate: Date,
    monthlyIncome: Number,

    // Step 4: Bank Information
    bankName: String,
    bankRoutingNumber: String,
    bankPhone: String,
    accountNumber: String,
    accountOpenDate: Date,
    accountType: String,

    // Step 4: Reference Information
    referenceFirstName: String,
    referenceLastName: String,
    referenceMobile: String,
    referenceRelation: String,

    // Common Fields
    password: String,
    image: String,
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
