package com.MajorProject.InventoryManagementSystem.services;
import com.MajorProject.InventoryManagementSystem.dtos.Response;
import com.MajorProject.InventoryManagementSystem.dtos.TransactionRequest;
import com.MajorProject.InventoryManagementSystem.enums.TransactionStatus;
import com.MajorProject.InventoryManagementSystem.models.Transaction;
import java.util.List;

public interface TransactionService {
    Response purchase(TransactionRequest transactionRequest);

    Response sell(TransactionRequest transactionRequest);

    Response returnToSupplier(TransactionRequest transactionRequest);

    Response getAllTransactions(int page, int size, String filter);

    Response getAllTransactionById(Long id);

    // CORRECTED: This method now returns a list of transactions directly.
    List<Transaction> getAllTransactionByMonthAndYear(int month, int year);

    Response updateTransactionStatus(Long transactionId, TransactionStatus status);
}