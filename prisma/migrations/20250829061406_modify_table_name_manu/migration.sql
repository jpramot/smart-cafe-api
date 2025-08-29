/*
  Warnings:

  - You are about to drop the `Drink` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `OrderItem` DROP FOREIGN KEY `OrderItem_drinkId_fkey`;

-- DropIndex
DROP INDEX `OrderItem_drinkId_fkey` ON `OrderItem`;

-- DropTable
DROP TABLE `Drink`;

-- CreateTable
CREATE TABLE `menu` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `price` DOUBLE NOT NULL,
    `image` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `OrderItem` ADD CONSTRAINT `OrderItem_drinkId_fkey` FOREIGN KEY (`drinkId`) REFERENCES `menu`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
