import React, { useState, useEffect } from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import Animated, {
  interpolateColor,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  useDerivedValue,
} from 'react-native-reanimated';


const Switcher = () => {
  const [isActive, setIsActive] = useState(false);

  const switchTranslate = useSharedValue(0);

  const background = useDerivedValue(() => {
    return withTiming(isActive ? 0 : 1);
  });

  const circleStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      background.value,
      [0, 1],
      ['red', 'pink'],
    ),
    transform: [
      {
        translateX: withSpring(switchTranslate.value, {
          mass: 1,
          damping: 15,
          stiffness: 120,
          overshootClamping: false,
          energyThreshold: 0.001,
        }),
      },
    ],
  }));

  const backgroundStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      background.value,
      [0, 1],
      ['blue' , 'green'],
    );

    return { backgroundColor };
  });

  const toggleSwitcher = () => {
      setIsActive(v => !v);
  };

  useEffect(() => {
    switchTranslate.value = isActive ? 3 : 20;
  }, [background, isActive, switchTranslate]);


  return (
    <TouchableWithoutFeedback onPress={toggleSwitcher}>
      <Animated.View style={[{
        borderRadius: 15,
        justifyContent: 'center',
        width: 35, height: 15
      }, backgroundStyle,]}>
        <Animated.View style={[{
          borderRadius: 20,
          shadowColor: 'black',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowRadius: 2.5,
          elevation: 4,
          width: 11, height: 11
        }, circleStyle, ]} />
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default Switcher;
