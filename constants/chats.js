export const chatData = [
  {
    id: '1',
    userName: 'Alice Johnson',
    userImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww',
    latestMessage: 'Hey! How are you doing today?',
    messageTime: '2:30 PM',
    isRead: false,
    userId: 'user1'
  },
  {
    id: '2',
    userName: 'Bob Smith',
    userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Thanks for the help yesterday!',
    messageTime: '1:15 PM',
    isRead: true,
    userId: 'user2'
  },
  {
    id: '3',
    userName: 'Emma Wilson',
    userImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Can we meet tomorrow for the project discussion?',
    messageTime: '11:45 AM',
    isRead: false,
    userId: 'user3'
  },
  {
    id: '4',
    userName: 'David Brown',
    userImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Perfect! See you then.',
    messageTime: '10:20 AM',
    isRead: true,
    userId: 'user4'
  },
  {
    id: '5',
    userName: 'Sarah Davis',
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'I sent you the documents you requested...',
    messageTime: 'Yesterday',
    isRead: true,
    userId: 'user5'
  },
  {
    id: '6',
    userName: 'Michael Chen',
    userImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Great job on the presentation!',
    messageTime: 'Yesterday',
    isRead: false,
    userId: 'user6'
  },
  {
    id: '7',
    userName: 'Jessica Taylor',
    userImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Are we still on for lunch tomorrow?',
    messageTime: '2 days ago',
    isRead: true,
    userId: 'user7'
  },
  {
    id: '8',
    userName: 'Ryan Martinez',
    userImage: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'The new update looks amazing!',
    messageTime: '2 days ago',
    isRead: false,
    userId: 'user8'
  },
  {
    id: '9',
    userName: 'Lisa Anderson',
    userImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Could you review my code when you have time?',
    messageTime: '3 days ago',
    isRead: true,
    userId: 'user9'
  },
  {
    id: '10',
    userName: 'James Wilson',
    userImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Thanks for the quick response!',
    messageTime: '3 days ago',
    isRead: false,
    userId: 'user10'
  },
  {
    id: '11',
    userName: 'Amanda Garcia',
    userImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'The meeting has been rescheduled to 3 PM',
    messageTime: '4 days ago',
    isRead: true,
    userId: 'user11'
  },
  {
    id: '12',
    userName: 'Kevin Lee',
    userImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Happy birthday! Hope you have a great day!',
    messageTime: '4 days ago',
    isRead: false,
    userId: 'user12'
  },
  {
    id: '13',
    userName: 'Rachel Thompson',
    userImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'I found the solution to the bug we discussed',
    messageTime: '5 days ago',
    isRead: true,
    userId: 'user13'
  },
  {
    id: '14',
    userName: 'Daniel Rodriguez',
    userImage: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Can you send me the project files?',
    messageTime: '5 days ago',
    isRead: false,
    userId: 'user14'
  },
  {
    id: '15',
    userName: 'Sophie Miller',
    userImage: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
    latestMessage: 'Looking forward to working with you on this project',
    messageTime: '1 week ago',
    isRead: true,
    userId: 'user15'
  }
]

// Demo conversation messages for each user
export const conversationData = {
  user1: [
    {
      id: 'm1',
      text: 'Hey! How are you doing today?',
      timestamp: '2:30 PM',
      isMe: false
    },
    {
      id: 'm2',
      text: 'Hi Alice! I\'m doing great, thanks for asking. How about you?',
      timestamp: '2:32 PM',
      isMe: true
    },
    {
      id: 'm3',
      text: 'I\'m doing well too! Just finished a big project at work.',
      timestamp: '2:33 PM',
      isMe: false
    },
    {
      id: 'm4',
      text: 'That\'s awesome! Congratulations 🎉',
      timestamp: '2:35 PM',
      isMe: true
    },
    {
      id: 'm5',
      text: 'Thank you! Want to grab coffee sometime this week to celebrate?',
      timestamp: '2:36 PM',
      isMe: false
    },
    {
      id: 'm6',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=1',
      timestamp: '2:38 PM',
      isMe: false
    },
    {
      id: 'm7',
      text: 'Beautiful sunset!',
      timestamp: '2:39 PM',
      isMe: true
    },
    {
      id: 'm8',
      type: 'attachment',
      fileName: 'Project_Report.pdf',
      fileType: 'pdf',
      fileSize: '2.5 MB',
      timestamp: '2:42 PM',
      isMe: false
    },
    {
      id: 'm9',
      text: 'Here\'s the report you asked for',
      timestamp: '2:42 PM',
      isMe: false
    },
    {
      id: 'm10',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=2',
      timestamp: '2:45 PM',
      isMe: true
    },
    {
      id: 'm11',
      type: 'attachment',
      fileName: 'Budget_2024.xlsx',
      fileType: 'excel',
      fileSize: '1.2 MB',
      timestamp: '2:50 PM',
      isMe: true
    },
    {
      id: 'm12',
      text: 'Updated the budget spreadsheet',
      timestamp: '2:50 PM',
      isMe: true
    }
  ],
  user2: [
    {
      id: 'm6',
      text: 'Thanks for the help yesterday!',
      timestamp: '1:15 PM',
      isMe: false
    },
    {
      id: 'm7',
      text: 'You\'re welcome! Happy to help anytime.',
      timestamp: '1:20 PM',
      isMe: true
    },
    {
      id: 'm8',
      type: 'attachment',
      fileName: 'Agenda.pdf',
      fileType: 'pdf',
      fileSize: '1.8 MB',
      timestamp: '1:25 PM',
      isMe: true
    },
    {
      id: 'm9',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=5',
      timestamp: '1:30 PM',
      isMe: false
    },
    {
      id: 'm10',
      text: 'Great photo from yesterday\'s event!',
      timestamp: '1:31 PM',
      isMe: false
    },
    {
      id: 'm11',
      type: 'attachment',
      fileName: 'Sales_Data.xlsx',
      fileType: 'excel',
      fileSize: '2.1 MB',
      timestamp: '1:35 PM',
      isMe: false
    },
    {
      id: 'm12',
      text: 'Here are the latest sales figures',
      timestamp: '1:35 PM',
      isMe: false
    },
    {
      id: 'm13',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=6',
      timestamp: '1:40 PM',
      isMe: true
    },
    {
      id: 'm14',
      type: 'attachment',
      fileName: 'Contract_Draft.pdf',
      fileType: 'pdf',
      fileSize: '950 KB',
      timestamp: '1:45 PM',
      isMe: true
    },
    {
      id: 'm15',
      text: 'Please review this draft',
      timestamp: '1:45 PM',
      isMe: true
    }
  ],
  user3: [
    {
      id: 'm8',
      text: 'Can we meet tomorrow for the project discussion?',
      timestamp: '11:45 AM',
      isMe: false
    },
    {
      id: 'm9',
      text: 'Sure! What time works best for you?',
      timestamp: '11:50 AM',
      isMe: true
    },
    {
      id: 'm10',
      text: 'How about 2 PM in the conference room?',
      timestamp: '11:52 AM',
      isMe: false
    },
    {
      id: 'm11',
      text: 'Perfect! I\'ll bring the presentation slides.',
      timestamp: '11:55 AM',
      isMe: true
    },
    {
      id: 'm12',
      text: 'Great! Looking forward to it.',
      timestamp: '11:56 AM',
      isMe: false
    },
    {
      id: 'm13',
      type: 'attachment',
      fileName: 'Presentation.pdf',
      fileType: 'pdf',
      fileSize: '3.1 MB',
      timestamp: '11:58 AM',
      isMe: true
    },
    {
      id: 'm14',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=9',
      timestamp: '12:00 PM',
      isMe: false
    },
    {
      id: 'm15',
      text: 'Check out this design mockup',
      timestamp: '12:01 PM',
      isMe: false
    },
    {
      id: 'm16',
      type: 'attachment',
      fileName: 'Design_Specs.xlsx',
      fileType: 'excel',
      fileSize: '1.7 MB',
      timestamp: '12:05 PM',
      isMe: true
    },
    {
      id: 'm17',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=10',
      timestamp: '12:10 PM',
      isMe: true
    },
    {
      id: 'm18',
      type: 'attachment',
      fileName: 'User_Manual.pdf',
      fileType: 'pdf',
      fileSize: '4.2 MB',
      timestamp: '12:15 PM',
      isMe: false
    },
    {
      id: 'm19',
      text: 'This should help with implementation',
      timestamp: '12:15 PM',
      isMe: false
    },
    {
      id: 'm20',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=11',
      timestamp: '12:20 PM',
      isMe: true
    },
    {
      id: 'm21',
      type: 'attachment',
      fileName: 'Test_Results.xlsx',
      fileType: 'excel',
      fileSize: '890 KB',
      timestamp: '12:25 PM',
      isMe: true
    },
    {
      id: 'm22',
      text: 'All tests passed successfully!',
      timestamp: '12:25 PM',
      isMe: true
    },
    {
      id: 'm23',
      type: 'image',
      imageUrl: 'https://picsum.photos/300/200?random=12',
      timestamp: '12:30 PM',
      isMe: false
    },
    {
      id: 'm24',
      type: 'attachment',
      fileName: 'Final_Report.pdf',
      fileType: 'pdf',
      fileSize: '2.8 MB',
      timestamp: '12:35 PM',
      isMe: false
    },
    {
      id: 'm25',
      text: 'Excellent work everyone!',
      timestamp: '12:40 PM',
      isMe: true
    }
  ],
  user4: [
    {
      id: 'm13',
      text: 'Perfect! See you then.',
      timestamp: '10:20 AM',
      isMe: false
    },
    {
      id: 'm14',
      text: 'Thanks for confirming. Have a great day!',
      timestamp: '10:25 AM',
      isMe: true
    },
    {
      id: 'm15',
      text: 'You too! 😊',
      timestamp: '10:26 AM',
      isMe: false
    }
  ],
  user5: [
    {
      id: 'm16',
      text: 'I sent you the documents you requested...',
      timestamp: 'Yesterday',
      isMe: false
    },
    {
      id: 'm17',
      text: 'Thank you! I\'ll review them today.',
      timestamp: 'Yesterday',
      isMe: true
    },
    {
      id: 'm18',
      text: 'Let me know if you need any clarifications.',
      timestamp: 'Yesterday',
      isMe: false
    },
    {
      id: 'm19',
      text: 'Will do. The documents look comprehensive.',
      timestamp: 'Yesterday',
      isMe: true
    }
  ],
  user6: [
    {
      id: 'm20',
      text: 'Great job on the presentation!',
      timestamp: 'Yesterday',
      isMe: false
    },
    {
      id: 'm21',
      text: 'Thank you! I was nervous but it went well.',
      timestamp: 'Yesterday',
      isMe: true
    },
    {
      id: 'm22',
      text: 'You did amazing! The client loved it.',
      timestamp: 'Yesterday',
      isMe: false
    },
    {
      id: 'm23',
      text: 'That\'s such a relief! Thanks for the feedback.',
      timestamp: 'Yesterday',
      isMe: true
    },
    {
      id: 'm24',
      text: 'We should celebrate! Coffee later?',
      timestamp: 'Yesterday',
      isMe: false
    }
  ],
  user7: [
    {
      id: 'm25',
      text: 'Are we still on for lunch tomorrow?',
      timestamp: '2 days ago',
      isMe: false
    },
    {
      id: 'm26',
      text: 'Yes! Looking forward to it.',
      timestamp: '2 days ago',
      isMe: true
    },
    {
      id: 'm27',
      text: 'Great! I found a new restaurant we should try.',
      timestamp: '2 days ago',
      isMe: false
    },
    {
      id: 'm28',
      text: 'Sounds perfect! What type of cuisine?',
      timestamp: '2 days ago',
      isMe: true
    },
    {
      id: 'm29',
      text: 'Italian! They have amazing pasta dishes.',
      timestamp: '2 days ago',
      isMe: false
    },
    {
      id: 'm30',
      text: 'My favorite! Can\'t wait to try it.',
      timestamp: '2 days ago',
      isMe: true
    }
  ],
  user8: [
    {
      id: 'm31',
      text: 'The new update looks amazing!',
      timestamp: '2 days ago',
      isMe: false
    },
    {
      id: 'm32',
      text: 'Thanks! We worked really hard on it.',
      timestamp: '2 days ago',
      isMe: true
    },
    {
      id: 'm33',
      text: 'It shows! The UI is so much cleaner now.',
      timestamp: '2 days ago',
      isMe: false
    },
    {
      id: 'm34',
      text: 'That was our main goal. User experience first!',
      timestamp: '2 days ago',
      isMe: true
    },
    {
      id: 'm35',
      text: 'Mission accomplished! 🎉',
      timestamp: '2 days ago',
      isMe: false
    }
  ],
  user9: [
    {
      id: 'm36',
      text: 'Could you review my code when you have time?',
      timestamp: '3 days ago',
      isMe: false
    },
    {
      id: 'm37',
      text: 'Of course! Send me the GitHub link.',
      timestamp: '3 days ago',
      isMe: true
    },
    {
      id: 'm38',
      text: 'Here it is: github.com/lisa/project-x',
      timestamp: '3 days ago',
      isMe: false
    },
    {
      id: 'm39',
      text: 'Thanks! I\'ll take a look this afternoon.',
      timestamp: '3 days ago',
      isMe: true
    },
    {
      id: 'm40',
      text: 'Perfect! No rush, whenever you\'re free.',
      timestamp: '3 days ago',
      isMe: false
    },
    {
      id: 'm41',
      text: 'Just finished reviewing. Great work overall!',
      timestamp: '3 days ago',
      isMe: true
    },
    {
      id: 'm42',
      text: 'Thank you so much! Any suggestions?',
      timestamp: '3 days ago',
      isMe: false
    }
  ],
  user10: [
    {
      id: 'm43',
      text: 'Thanks for the quick response!',
      timestamp: '3 days ago',
      isMe: false
    },
    {
      id: 'm44',
      text: 'No problem! Happy to help.',
      timestamp: '3 days ago',
      isMe: true
    },
    {
      id: 'm45',
      text: 'Your solution worked perfectly.',
      timestamp: '3 days ago',
      isMe: false
    },
    {
      id: 'm46',
      text: 'Glad to hear it! Let me know if you need anything else.',
      timestamp: '3 days ago',
      isMe: true
    }
  ],
  user11: [
    {
      id: 'm47',
      text: 'The meeting has been rescheduled to 3 PM',
      timestamp: '4 days ago',
      isMe: false
    },
    {
      id: 'm48',
      text: 'Got it! Thanks for letting me know.',
      timestamp: '4 days ago',
      isMe: true
    },
    {
      id: 'm49',
      text: 'Should I send out updated calendar invites?',
      timestamp: '4 days ago',
      isMe: false
    },
    {
      id: 'm50',
      text: 'Yes please, that would be helpful.',
      timestamp: '4 days ago',
      isMe: true
    },
    {
      id: 'm51',
      text: 'Done! Everyone should have the update now.',
      timestamp: '4 days ago',
      isMe: false
    }
  ],
  user12: [
    {
      id: 'm52',
      text: 'Happy birthday! Hope you have a great day!',
      timestamp: '4 days ago',
      isMe: false
    },
    {
      id: 'm53',
      text: 'Thank you so much! 🎂',
      timestamp: '4 days ago',
      isMe: true
    },
    {
      id: 'm54',
      text: 'Any special plans for today?',
      timestamp: '4 days ago',
      isMe: false
    },
    {
      id: 'm55',
      text: 'Dinner with family and friends tonight!',
      timestamp: '4 days ago',
      isMe: true
    },
    {
      id: 'm56',
      text: 'Sounds wonderful! Enjoy your celebration! 🎉',
      timestamp: '4 days ago',
      isMe: false
    }
  ],
  user13: [
    {
      id: 'm57',
      text: 'I found the solution to the bug we discussed',
      timestamp: '5 days ago',
      isMe: false
    },
    {
      id: 'm58',
      text: 'That\'s fantastic! What was causing it?',
      timestamp: '5 days ago',
      isMe: true
    },
    {
      id: 'm59',
      text: 'It was a race condition in the async function.',
      timestamp: '5 days ago',
      isMe: false
    },
    {
      id: 'm60',
      text: 'Ah, those are tricky to debug. Good catch!',
      timestamp: '5 days ago',
      isMe: true
    },
    {
      id: 'm61',
      text: 'Thanks! I\'ll push the fix to the repo.',
      timestamp: '5 days ago',
      isMe: false
    },
    {
      id: 'm62',
      text: 'Perfect! I\'ll test it once it\'s deployed.',
      timestamp: '5 days ago',
      isMe: true
    }
  ],
  user14: [
    {
      id: 'm63',
      text: 'Can you send me the project files?',
      timestamp: '5 days ago',
      isMe: false
    },
    {
      id: 'm64',
      text: 'Sure! Which specific files do you need?',
      timestamp: '5 days ago',
      isMe: true
    },
    {
      id: 'm65',
      text: 'The design mockups and technical specs.',
      timestamp: '5 days ago',
      isMe: false
    },
    {
      id: 'm66',
      text: 'I\'ll email them to you in the next hour.',
      timestamp: '5 days ago',
      isMe: true
    },
    {
      id: 'm67',
      text: 'Perfect! Thanks for the quick turnaround.',
      timestamp: '5 days ago',
      isMe: false
    }
  ],
  user15: [
    {
      id: 'm68',
      text: 'Looking forward to working with you on this project',
      timestamp: '1 week ago',
      isMe: false
    },
    {
      id: 'm69',
      text: 'Same here! It\'s going to be exciting.',
      timestamp: '1 week ago',
      isMe: true
    },
    {
      id: 'm70',
      text: 'I\'ve heard great things about your work.',
      timestamp: '1 week ago',
      isMe: false
    },
    {
      id: 'm71',
      text: 'That\'s very kind! I\'m excited to collaborate.',
      timestamp: '1 week ago',
      isMe: true
    },
    {
      id: 'm72',
      text: 'Should we schedule a kickoff meeting?',
      timestamp: '1 week ago',
      isMe: false
    },
    {
      id: 'm73',
      text: 'Absolutely! How about next Monday?',
      timestamp: '1 week ago',
      isMe: true
    }
  ]
}