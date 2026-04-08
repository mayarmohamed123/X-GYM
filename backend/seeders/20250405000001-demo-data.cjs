'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const hash = async (p) => bcrypt.hash(p, 12);

    await queryInterface.bulkInsert('users', [
      {
        id: 2,
        name: 'موظف الاستقبال',
        email: 'reception@xgym.local',
        password: await hash('Reception123!'),
        role: 'RECEPTION',
        status: 'ACTIVE',
        createdBy: 1,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 3,
        name: 'مدرب قيد الانتظار',
        email: 'pending.trainer@xgym.local',
        password: await hash('Trainer123!'),
        role: 'TRAINER',
        status: 'PENDING',
        createdBy: null,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 4,
        name: 'مدرب معتمد',
        email: 'trainer@xgym.local',
        password: await hash('Trainer123!'),
        role: 'TRAINER',
        status: 'ACTIVE',
        createdBy: 1,
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });


    await queryInterface.bulkInsert('trainers', [
      {
        id: 1,
        userId: 3,
        specialization: 'قوة',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 2,
        userId: 4,
        specialization: 'لياقة وكارديو',
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('members', [
      {
        id: 1,
        fullName: 'أحمد محمد',
        phone: '01012345678',
        email: 'ahmed@example.com',
        age: 28,
        gender: 'male',
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 2,
        fullName: 'سارة علي',
        phone: '01098765432',
        email: 'sara@example.com',
        age: 24,
        gender: 'female',
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    const today = now.toISOString().slice(0, 10);
    const nextMonth = new Date(now);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const end = nextMonth.toISOString().slice(0, 10);

    await queryInterface.bulkInsert('subscriptions', [
      {
        id: 1,
        memberId: 1,
        planName: 'شهري',
        startDate: today,
        endDate: end,
        price: 500.0,
        status: 'ACTIVE',
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('payments', [
      {
        id: 1,
        memberId: 1,
        subscriptionId: 1,
        amount: 500.0,
        paymentDate: today,
        method: 'cash',
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('attendances', [
      {
        id: 1,
        memberId: 1,
        checkInTime: now,
        checkOutTime: null,
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('classes', [
      {
        id: 1,
        name: 'كروس فيت صباحي',
        trainerId: 2,
        schedule: 'السبت والثلاثاء 8:00–9:00',
        capacity: 15,
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('expenses', [
      {
        id: 1,
        description: 'صيانة أجهزة',
        amount: 200.0,
        expenseDate: today,
        category: 'maintenance',
        createdAt: now,
        updatedAt: now,
      },
    ], { ignoreDuplicates: true });
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('expenses', null, {});
    await queryInterface.bulkDelete('classes', null, {});
    await queryInterface.bulkDelete('attendances', null, {});
    await queryInterface.bulkDelete('payments', null, {});
    await queryInterface.bulkDelete('subscriptions', null, {});
    await queryInterface.bulkDelete('members', null, {});
    await queryInterface.bulkDelete('trainers', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
