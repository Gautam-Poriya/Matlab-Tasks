-- CreateTable
CREATE TABLE "Todo" (
    "id" SERIAL NOT NULL,
    "data" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Todo_pkey" PRIMARY KEY ("id")
);
