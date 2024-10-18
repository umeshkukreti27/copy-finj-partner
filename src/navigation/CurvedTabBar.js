const CustomTabButton = ({position, label, onPress}) => {
  const isCenter = position === 'center';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={isCenter ? styles.roundButton : styles.sideButton}>
      {isCenter ? (
        <Text style={styles.roundButtonText}>+</Text>
      ) : (
        <Text style={styles.buttonText}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};
