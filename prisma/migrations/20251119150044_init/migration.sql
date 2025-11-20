/*
  Warnings:

  - Added the required column `Age` to the `User` table without a default value. This is not possible if the table is not empty.
  - Made the column `address` on table `user` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `user` ADD COLUMN `Age` VARCHAR(191) NOT NULL,
    MODIFY `address` VARCHAR(191) NOT NULL;
