/*
  Warnings:

  - You are about to drop the column `Age` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `user` table. All the data in the column will be lost.
  - Added the required column `nama` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tempat` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `umur` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `User_email_key` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `Age`,
    DROP COLUMN `address`,
    DROP COLUMN `email`,
    DROP COLUMN `name`,
    ADD COLUMN `nama` VARCHAR(191) NOT NULL,
    ADD COLUMN `tempat` VARCHAR(191) NOT NULL,
    ADD COLUMN `umur` INTEGER NOT NULL;
