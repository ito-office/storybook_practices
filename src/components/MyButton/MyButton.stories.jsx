import MyButton from "./MyButton";

export default {
  title: 'Components/MyButton',
  component: MyButton,
  tags: ['autodocs'],

  argTypes: {
    primary: {
      control: 'boolean',
      description: 'プライマリボタンかどうかを指定します。true の場合は強調スタイルになります。',
    },

    backgroundColor: {
      control: 'color',
      description: 'ボタンの背景色を指定します。未指定の場合はデフォルトスタイルが適用されます。',
    },

    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'ボタンサイズを指定します。small / medium / large の3種類です。',
    },

    label: {
      control: 'text',
      description: 'ボタン内に表示するテキストを指定します。',
    },

    onClick: {
      action: 'clicked',
      description: 'ボタンクリック時に実行されるイベントです。',
    },
  },

  args: {
    primary: false,
    size: 'medium',
    label: 'Button',
  },
};

export const Primary = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};

export const Secondary = {
  args: {
    primary: false,
    label: 'Secondary Button',
  },
};

export const Small = {
  args: {
    size: 'small',
    label: 'Small Button',
  },
};

export const Medium = {
  args: {
    size: 'medium',
    label: 'Medium Button',
  },
};

export const Large = {
  args: {
    size: 'large',
    label: 'Large Button',
  },
};

// //　基本情報を宣言
// export default {
//     title: 'MyApp/MyButton',
//     component: MyButton,
//     tags: ['autodocs'],
//     argTypes:{
//         primary:{
//             type: 'boolean',
//             description: 'Primaryカラーを有効にするか',
//         },
//         backgroundColor:{
//             type: 'string',
//             description: '背景色',
//         },
//         size:{
//             type:'enum',
//             options:['small', 'medium', 'large'],
//             description: 'ボタンの大きさ',
//         },
//         label:{
//             type: 'string',
//             description:'ボタンのキャプション',
//         },
//         onClick:{
//             type:'function',
//             description:'clickハンドラー',
//         },
//     },
// };

// export const Index = {
//     args:{
//         primary: true,
//         size: 'medium',
//         label: 'ボタン',
//         onclick: () => console.log('Hello, Storybook!!')
//     }
// };

// export const White = {
//     args:{
//         size: 'small',
//         label: 'ホワイト',
//         backgroundColor: '#fff'
//     }
// };



