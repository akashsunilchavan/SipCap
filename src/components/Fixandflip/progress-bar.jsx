const ProgressBar = ({ currentStep, stepLabels }) => {
  return (
    <div className="flex items-start justify-between w-full px-4 py-8">
      {stepLabels.map((label, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div className={`h-1.5 w-full ${index <= currentStep ? "bg-[#073fd8e4]" : "bg-stone-300"}`} />
          <div className="mt-2 text-sm font-medium text-center text-gray-800">{label}</div>
        </div>
      ))}
    </div>
  )
}

export default ProgressBar
