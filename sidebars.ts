import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {type: 'category', label: '产品介绍', items: ['product/p30']},
    {type: 'category', label: '遥控器操作指南',
      link: {type: 'doc', id: 'remote-control/index'},
      items: ['remote-control/sbus', 'remote-control/gamepad'],
    },
    {type: 'category', label: 'LatentOS SDK',
      link: {type: 'doc', id: 'intro'},
      items: [
        {type: 'category', label: '快速开始', items: [
          'getting-started/prerequisites', 'getting-started/install',
          'getting-started/connect', 'getting-started/first-example',
        ]},
        {type: 'category', label: '开发指南', items: [
          'integrate/index', 'integrate/cpp', 'integrate/python', 'integrate/ros2',
          'integrate/session',
        ]},
        {type: 'category', label: '功能指南', items: [
          'examples/index', 'examples/device-info', 'examples/robot-status',
          {type: 'category', label: '运动控制', items: [
            'examples/groups-and-policies', 'examples/switch-group',
            'examples/query-motion-state', 'examples/policy-snapshot',
            'examples/control-authority', 'examples/send-velocity',
          ]},
          'examples/telemetry',
          {type: 'category', label: '电源与电池', items: [
            'examples/battery', 'examples/power-sleep',
          ]},
          'examples/camera', 'examples/low-level',
          'examples/pointcloud',
        ]},
        {type: 'category', label: 'API 参考', items: [
          {type: 'category', label: 'C++', items: [
            'api/cpp/index', 'api/cpp/core', 'api/cpp/device-info',
            'api/cpp/robot-status', 'api/cpp/motion', 'api/cpp/control-authority',
            'api/cpp/telemetry', 'api/cpp/power', 'api/cpp/camera',
            'api/cpp/low-level', 'api/cpp/nav',
          ]},
          'api/python', 'api/ros2',
        ]},
        'faq', 'migration',
      ],
    },
    {type: 'category', label: '选装设备',
      link: {type: 'doc', id: 'peripherals/index'},
      items: ['peripherals/depthai-oak-d'],
    },
  ],
};

export default sidebars;
