'use client';

import MatchingQuestion from './components/MatchingQuestion';

export default function Home() {
  const leftItems = [
    { id: 'q1', content: 'Một hình chữ nhật có chiều dài 12cm và chiều rộng 8cm. Tính chu vi?' },
    { id: 'q2', content: 'Lan có 45 viên bi, cho bạn 18 viên. Lan còn lại bao nhiêu viên?' },
    { id: 'q3', content: 'Một con gà có 2 chân. Hỏi 6 con gà có bao nhiêu chân?' },
    { id: 'q4', content: 'Chia đều 28 cái kẹo cho 4 bạn. Mỗi bạn được bao nhiêu cái?' },
    { id: 'q5', content: 'Bình có 15 quyển vở, mẹ mua thêm cho 12 quyển nữa. Bình có tất cả bao nhiêu quyển?' },
  ];

  const rightItems = [
    { id: 'a1', content: '12 chân' },
    { id: 'a2', content: '27 viên bi' },
    { id: 'a3', content: '7 cái kẹo' },
    { id: 'a4', content: '27 quyển vở' },
    { id: 'a5', content: '40cm' },
  ];

  return (
    <div className="min-h-screen p-4 sm:p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            Demo Component Matching (Ghép nối)
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Junior Frontend Developer Test - ReactJS
          </p>
        </div>

        <MatchingQuestion
          title="Bài tập Toán lớp 3: Ghép bài toán với đáp án"
          description="Đọc kỹ đề bài và ghép với đáp án đúng nhất"
          leftItems={leftItems}
          rightItems={rightItems}
        />

        <footer className="mt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>Nguyễn Hoàng Tuấn</p>
          <p>tuanxyz113@gmail.com</p>
        </footer>
      </div>
    </div>
  );
}
