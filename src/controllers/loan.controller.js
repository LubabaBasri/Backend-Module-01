const getAllLoans = (req, res) => {
    res.send("Get all loans");
};

const createLoan = (req, res) => {
    res.send("Loan created successfully");
};

const getLoanById = (req, res) => {
    res.send(`Get loan with ID: ${req.params.id}`);
};

const updateLoan = (req, res) => {
    res.send(`Loan ${req.params.id} updated`);
};

const deleteLoan = (req, res) => {
    res.send(`Loan ${req.params.id} deleted`);
};

module.exports = {
    getAllLoans,
    createLoan,
    getLoanById,
    updateLoan,
    deleteLoan,
};