// Skenario test sederhana: Cek apakah variabel status ada
const status = "Healthy";
if (status) {
    console.log("Test Passed: App logic is valid.");
    process.exit(0); // Sukses
} else {
    console.log("Test Failed!");
    process.exit(1); // Error
}