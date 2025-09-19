// src/services/printer.service.js
const escpos = require("escpos");
const usb = require("escpos-usb");
const Network = require("escpos-network");
const iconv = require("iconv-lite");
const { ApiError } = require("../utils/apiError");

/**
 * Parses the printer name to determine type, IP, and port.
 * @param {string} printerName The user-provided printer name (e.g., 'usb' or '192.168.1.100:9100').
 * @returns {object} An object containing the printer type and connection details.
 */
const parsePrinterName = (printerName) => {
  if (printerName.toLowerCase() === "usb") {
    return { type: "usb" };
  }

  const [ip, port] = printerName.split(":");
  if (!ip) {
    throw new ApiError(
      400,
      "Invalid printer name format. Use 'usb' or 'IP[:PORT]'."
    );
  }

  return {
    type: "network",
    ip: ip,
    port: port ? parseInt(port, 10) : 9100, // Default to 9100 if port is not provided
  };
};

/**
 * Prints a structured receipt on an ESC/POS printer.
 * @param {object} receiptData The receipt data in a structured JSON format.
 * @param {string} printerName The user-provided printer name.
 * @param {number} copies The number of copies to print.
 * @returns {Promise<void>}
 */
const printReceipt = async (receiptData, printerName, copies = 1) => {
  let device;
  const printerDetails = parsePrinterName(printerName);

  try {
    // Dynamically select the printer adapter based on the parsed details.
    if (printerDetails.type === "usb") {
      device = new usb();
      console.log("🖨️ USB printer selected.");
    } else {
      device = new Network(printerDetails.ip, printerDetails.port);
      console.log(
        `🖨️ Network printer selected at ${printerDetails.ip}:${printerDetails.port}`
      );
    }

    // Attempt to open the connection to the printer device.
    await new Promise((resolve, reject) => {
      device.open((err) => {
        if (err) {
          console.error("Failed to open device connection:", err);
          if (err.message.includes("LIBUSB_ERROR_NOT_FOUND")) {
            return reject(
              new ApiError(
                500,
                "USB printer not found. Please ensure it's connected and powered on."
              )
            );
          }
          return reject(
            new ApiError(
              500,
              "Failed to connect to the printer. Check IP/Port or network connection."
            )
          );
        }
        resolve();
      });
    });

    const printer = new escpos.Printer(device, { encoding: "GB18030" });
    console.log(`✅ Connected to printer. Printing ${copies} copy(s)...`);

    // Loop to print the desired number of copies.
    for (let i = 0; i < copies; i++) {
      console.log(`Printing copy ${i + 1} of ${copies}...`);

      // Print the header section.
      // printer
      //     .align("ct")
      //     .style("b")
      //     .size(2, 2)
      //     .text(receiptData.header.storeName)
      //     .size(1, 1)
      //     .style("normal")
      //     .text(receiptData.header.address)
      //     .feed(2);

      // // Print a structured table for the items.
      // printer
      //     .align("lt")
      //     .text(`Transaction ID: ${receiptData.summary.transactionId}`)
      //     .drawLine()
      //     .feed(1);

      // for (const item of receiptData.items) {
      //     printer.table([ item.name, `x${item.qty}`, `$${item.price.toFixed(2)}` ]);
      // }

      // printer
      //     .feed(1)
      //     .drawLine()
      //     .align("rt")
      //     .text(`TOTAL: $${receiptData.summary.total.toFixed(2)}`)
      //     .feed(1);

      // // Print the footer and cut the paper.
      // printer
      //     .align("ct")
      //     .text(receiptData.footer.message);

      // // Add a separator for multiple copies if not the last one.
      // if (i < copies - 1) {
      //   printer.feed(5).drawLine();
      // }

      printer
        .encode("GB18030")
        .align("ct")
        .size(0, 0)
        .text(`Test Print - Copy ${i + 1}`)
        .text("----------------------------------")
        .text(iconv.encode(receiptData, "GB18030"))
        .feed(3);
    }

    printer.cut().close();
    console.log("✅ All print jobs completed successfully.");
  } catch (error) {
    console.error("Printing error:", error);
    throw error; // Re-throw the error for the global handler.
  } finally {
    // Ensure the device is closed, even if an error occurs.
    if (device && device.device) {
      device.close();
    }
  }
};

module.exports = { printReceipt };
