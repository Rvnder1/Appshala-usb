
// export const fetchVideos = (page = 1, limit = 20) => {
//   const allDummyVideos = [
//     {
//       id: 'vid_1',
//       title: 'Lesson 1',

//       thumbnailUrl: require('../../assets/thumbnails/lesson1.png'),
//       videoUrl: require('../../assets/media/Lesson1.mp4'),
//       duration: '45:00',
//     },
//     {
//       id: 'vid_2',
//       title: 'Lesson 2',
//       thumbnailUrl: require('../../assets/thumbnails/lesson2.png'),
//       videoUrl: require('../../assets/media/Lesson2.mp4'),
//       duration: '51:30',
//     },
//     {
//       id: 'vid_3',
//       title: 'Lesson 3',
//       thumbnailUrl: require('../../assets/thumbnails/lesson3.png'),
//       videoUrl: require('../../assets/media/Lesson3.mp4'),
//       duration: '38:15',
//     },
//     {
//       id: 'vid_4',
//       title: 'Lesson 4',
//       thumbnailUrl: require('../../assets/thumbnails/lesson4.png'),
//       videoUrl: require('../../assets/media/Lesson4.mp4'),
//       duration: '42:45',
//     },
//     {
//       id: 'vid_5',
//       title: 'Lesson 5',
//       thumbnailUrl: require('../../assets/thumbnails/lesson5.png'),
//       videoUrl: require('../../assets/media/Lesson5.mp4'),
//       duration: '50:00',
//     },
//   ];

//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const start = (page - 1) * limit;
//       const end = start + limit;
//       const paginatedVideos = allDummyVideos.slice(start, end);

//       resolve({
//         data: { videos: paginatedVideos },
//       });
//     }, 300); 
//   });
// };
export const fetchVideos = (weekId = 1, dayId = 1) => {
  const allDummyVideos = [
    {
      id: 'vid_1',
      title: 'Lesson 1',
      thumbnailUrl: require('../../assets/thumbnails/lesson1.png'),
      videoUrl: require('../../assets/media/Lesson1.mp4'),
      duration: '45:00',
    },
    {
      id: 'vid_2',
      title: 'Lesson 2',
      thumbnailUrl: require('../../assets/thumbnails/lesson2.png'),
      videoUrl: require('../../assets/media/Lesson2.mp4'),
      duration: '51:30',
    },
    {
      id: 'vid_3',
      title: 'Lesson 3',
      thumbnailUrl: require('../../assets/thumbnails/lesson3.png'),
      videoUrl: require('../../assets/media/Lesson3.mp4'),
      duration: '38:15',
    },
    {
      id: 'vid_4',
      title: 'Lesson 4',
      thumbnailUrl: require('../../assets/thumbnails/lesson4.png'),
      videoUrl: require('../../assets/media/Lesson4.mp4'),
      duration: '42:45',
    },
    {
      id: 'vid_5',
      title: 'Lesson 5',
      thumbnailUrl: require('../../assets/thumbnails/lesson5.png'),
      videoUrl: require('../../assets/media/Lesson5.mp4'),
      duration: '50:00',
    },
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      // For now, return all videos regardless of week/day
      // Later you can add logic to filter by weekId and dayId
      resolve({
        data: { videos: allDummyVideos },
      });
    }, 300); 
  });
};
